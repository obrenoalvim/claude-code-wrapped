import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import type { WrappedStats } from '../types.ts';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface RawUsage {
  input_tokens?: number;
  output_tokens?: number;
  cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
}

interface TranscriptLine {
  type?: string;
  timestamp?: string;
  sessionId?: string;
  cwd?: string;
  message?: {
    role?: string;
    model?: string;
    usage?: RawUsage;
    content?: unknown;
  };
}

function normalizeModel(model?: string): string | null {
  if (!model || model === '<synthetic>') return null;
  const m = model.toLowerCase();
  if (m.includes('opus')) return 'Opus';
  if (m.includes('sonnet')) return 'Sonnet';
  if (m.includes('haiku')) return 'Haiku';
  return 'Other';
}

async function findTranscriptFiles(projectsDir: string): Promise<string[]> {
  const files: string[] = [];
  let projectDirs: string[];
  try {
    projectDirs = await fs.readdir(projectsDir);
  } catch {
    return files;
  }
  for (const dir of projectDirs) {
    const full = path.join(projectsDir, dir);
    let stat;
    try {
      stat = await fs.stat(full);
    } catch {
      continue;
    }
    if (!stat.isDirectory()) continue;
    let entries: string[];
    try {
      entries = await fs.readdir(full);
    } catch {
      continue;
    }
    // Only top-level *.jsonl files per project (skip nested subagents/ transcripts,
    // which would double-count tool calls that already belong to a parent session)
    for (const entry of entries) {
      if (entry.endsWith('.jsonl')) {
        files.push(path.join(full, entry));
      }
    }
  }
  return files;
}

export async function scanClaudeCodeHistory(): Promise<WrappedStats> {
  const projectsDir = path.join(os.homedir(), '.claude', 'projects');
  const files = await findTranscriptFiles(projectsDir);

  let totalMessages = 0;
  let totalToolCalls = 0;
  let totalTokens = 0;
  const toolCounts = new Map<string, number>();
  const modelCounts = new Map<string, number>();
  const weekdayCounts = new Array(7).fill(0);
  const hourCounts = new Array(24).fill(0);
  const activeDates = new Set<string>();
  const sessionIds = new Set<string>();
  const projectSessionMap = new Map<string, Set<string>>(); // projectName -> sessionIds
  let firstTs: number | null = null;
  let lastTs: number | null = null;

  for (const file of files) {
    let content: string;
    try {
      content = await fs.readFile(file, 'utf-8');
    } catch {
      continue;
    }
    const lines = content.split('\n');
    let fileSessionId: string | null = null;
    let projectCapturedForFile = false;

    for (const line of lines) {
      if (!line.trim()) continue;
      let obj: TranscriptLine;
      try {
        obj = JSON.parse(line);
      } catch {
        continue;
      }

      if (obj.sessionId && !fileSessionId) {
        fileSessionId = obj.sessionId;
        sessionIds.add(obj.sessionId);
      }
      if (!projectCapturedForFile && obj.cwd && (obj.sessionId || fileSessionId)) {
        const sid = obj.sessionId ?? fileSessionId!;
        const projectName = path.basename(obj.cwd) || obj.cwd;
        if (!projectSessionMap.has(projectName)) projectSessionMap.set(projectName, new Set());
        projectSessionMap.get(projectName)!.add(sid);
        projectCapturedForFile = true;
      }

      if ((obj.type !== 'user' && obj.type !== 'assistant') || !obj.message) continue;

      totalMessages++;

      if (obj.timestamp) {
        const d = new Date(obj.timestamp);
        const t = d.getTime();
        if (!Number.isNaN(t)) {
          if (firstTs === null || t < firstTs) firstTs = t;
          if (lastTs === null || t > lastTs) lastTs = t;
          weekdayCounts[d.getUTCDay()]++;
          hourCounts[d.getUTCHours()]++;
          activeDates.add(obj.timestamp.slice(0, 10));
        }
      }

      if (obj.type === 'assistant' && obj.message.usage) {
        // Only output tokens: input/cache figures are dominated by repeated context
        // re-reads per turn and would make this stat meaninglessly huge.
        totalTokens += obj.message.usage.output_tokens ?? 0;
      }

      const modelName = normalizeModel(obj.message.model);
      if (modelName) modelCounts.set(modelName, (modelCounts.get(modelName) ?? 0) + 1);

      if (obj.type === 'assistant' && Array.isArray(obj.message.content)) {
        for (const block of obj.message.content as Array<{ type?: string; name?: string }>) {
          if (block && block.type === 'tool_use' && block.name) {
            totalToolCalls++;
            toolCounts.set(block.name, (toolCounts.get(block.name) ?? 0) + 1);
          }
        }
      }
    }
  }

  if (sessionIds.size === 0) {
    return emptyStats();
  }

  // Longest streak of consecutive active days
  const sortedDates = [...activeDates].sort();
  let longestStreak = 0;
  let currentRun = 0;
  let prevDay: number | null = null;
  for (const dateStr of sortedDates) {
    const dayNum = Date.parse(dateStr + 'T00:00:00Z') / 86400000;
    if (prevDay !== null && dayNum === prevDay + 1) {
      currentRun++;
    } else {
      currentRun = 1;
    }
    longestStreak = Math.max(longestStreak, currentRun);
    prevDay = dayNum;
  }

  const mostActiveWeekdayIdx = weekdayCounts.indexOf(Math.max(...weekdayCounts));
  const mostActiveHour = hourCounts.indexOf(Math.max(...hourCounts));

  let topProject: string | null = null;
  let topProjectSessions = 0;
  for (const [name, sessions] of projectSessionMap) {
    if (sessions.size > topProjectSessions) {
      topProject = name;
      topProjectSessions = sessions.size;
    }
  }

  const toolBreakdown = [...toolCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const modelBreakdown = [...modelCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const { persona, personaLine } = derivePersona({
    toolBreakdown,
    mostActiveHour,
    totalSessions: sessionIds.size,
    totalToolCalls,
    daysActive: activeDates.size,
  });

  return {
    hasData: true,
    generatedAt: new Date().toISOString(),
    totalSessions: sessionIds.size,
    totalMessages,
    totalToolCalls,
    toolBreakdown,
    daysActive: activeDates.size,
    longestStreak,
    mostActiveWeekday: WEEKDAYS[mostActiveWeekdayIdx] ?? 'Monday',
    mostActiveHour,
    firstSessionDate: firstTs ? new Date(firstTs).toISOString() : null,
    lastSessionDate: lastTs ? new Date(lastTs).toISOString() : null,
    topProject,
    topProjectSessions,
    totalTokens,
    modelBreakdown,
    persona,
    personaLine,
  };
}

function derivePersona(input: {
  toolBreakdown: Array<{ name: string; count: number }>;
  mostActiveHour: number;
  totalSessions: number;
  totalToolCalls: number;
  daysActive: number;
}): { persona: string; personaLine: string } {
  const topTool = input.toolBreakdown[0];
  const topToolShare = topTool ? topTool.count / Math.max(input.totalToolCalls, 1) : 0;

  if (input.mostActiveHour >= 0 && input.mostActiveHour <= 4) {
    return { persona: 'Night Owl', personaLine: 'Your best code happens after midnight.' };
  }
  if (topTool?.name === 'Agent' && topToolShare > 0.15) {
    return { persona: 'Agent Dispatcher', personaLine: 'You delegate. Subagents do the typing.' };
  }
  if (topTool?.name === 'Bash' && topToolShare > 0.3) {
    return { persona: 'Bash Whisperer', personaLine: 'The terminal is your real editor.' };
  }
  if (topTool?.name === 'Edit' && topToolShare > 0.3) {
    return { persona: 'Precision Editor', personaLine: 'Surgical diffs, not full rewrites.' };
  }
  if (input.daysActive >= 200) {
    return { persona: 'Daily Driver', personaLine: 'Claude Code is just part of your day now.' };
  }
  if (input.totalSessions >= 500) {
    return { persona: 'Power User', personaLine: 'Five hundred sessions and counting.' };
  }
  return { persona: 'Steady Builder', personaLine: 'Consistent work, one session at a time.' };
}

function emptyStats(): WrappedStats {
  return {
    hasData: false,
    generatedAt: new Date().toISOString(),
    totalSessions: 0,
    totalMessages: 0,
    totalToolCalls: 0,
    toolBreakdown: [],
    daysActive: 0,
    longestStreak: 0,
    mostActiveWeekday: 'Monday',
    mostActiveHour: 0,
    firstSessionDate: null,
    lastSessionDate: null,
    topProject: null,
    topProjectSessions: 0,
    totalTokens: 0,
    modelBreakdown: [],
    persona: 'Newcomer',
    personaLine: "No Claude Code history found on this machine yet.",
  };
}
