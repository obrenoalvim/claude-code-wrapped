import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

process.env.TZ = 'America/Sao_Paulo';
const { scanClaudeCodeHistory } = await import('../src/server/scan-transcripts.ts');

function scan(t, lines) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'ccw-'));
  t.after(() => rmSync(dir, { recursive: true }));
  mkdirSync(path.join(dir, 'projects', 'demo'), { recursive: true });
  writeFileSync(path.join(dir, 'projects', 'demo', 's.jsonl'), lines.map((l) => JSON.stringify(l)).join('\n'));
  process.env.CLAUDE_CONFIG_DIR = dir;
  return scanClaudeCodeHistory();
}

const at = (timestamp, type, message) => ({ type, timestamp, sessionId: 's', cwd: '/demo', message });
const reply = (id, block, output_tokens) => ({
  id,
  model: 'claude-fable-5-2',
  usage: { output_tokens },
  content: [block],
});

test('a reply split in several lines counts once, and tool results are not messages', async (t) => {
  const time = '2026-05-10T15:00:00.000Z';
  const stats = await scan(t, [
    at(time, 'user', { content: 'hi' }),
    at(time, 'assistant', reply('m1', { type: 'text' }, 40)),
    at(time, 'assistant', reply('m1', { type: 'tool_use', name: 'Bash' }, 100)),
    at(time, 'assistant', reply('m1', { type: 'tool_use', name: 'Read' }, 100)),
    at(time, 'user', { content: [{ type: 'tool_result' }] }),
    at(time, 'assistant', reply('m2', { type: 'text' }, 7)),
  ]);

  assert.equal(stats.totalMessages, 3);
  assert.equal(stats.totalTokens, 107);
  assert.equal(stats.totalToolCalls, 2);
  assert.deepEqual(stats.modelBreakdown, [{ name: 'Fable', count: 2 }]);
});

test('days follow the local date', async (t) => {
  const stats = await scan(t, [
    at('2026-05-10T15:00:00.000Z', 'user', { content: 'afternoon' }),
    at('2026-05-11T01:00:00.000Z', 'user', { content: 'ten at night, same day' }),
  ]);

  assert.equal(stats.daysActive, 1);
  assert.equal(stats.longestStreak, 1);
});
