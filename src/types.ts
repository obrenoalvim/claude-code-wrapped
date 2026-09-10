import type { PersonaKey } from './i18n/strings';

export interface WrappedStats {
  hasData: boolean;
  generatedAt: string;
  totalSessions: number;
  totalMessages: number;
  totalToolCalls: number;
  toolBreakdown: Array<{ name: string; count: number }>;
  daysActive: number;
  longestStreak: number;
  mostActiveWeekday: string;
  mostActiveWeekdayIdx: number;
  mostActiveHour: number;
  firstSessionDate: string | null;
  lastSessionDate: string | null;
  topProject: string | null;
  topProjectSessions: number;
  totalTokens: number;
  modelBreakdown: Array<{ name: string; count: number }>;
  personaKey: PersonaKey;
}
