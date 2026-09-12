import type { Locale } from './locale';

export interface Dict {
  badge: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  ledeBefore: string;
  ledeAfter: string;
  portrait: string;
  landscape: string;
  downloadBtn: string;
  loadingText: string;
  emptyState: string;
  loadError: string;
  footerDisclaimer: string;
  statSessions: string;
  statMessages: string;
  statToolCalls: string;
  statDaysActive: string;
  statLongestStreak: string;
  statPeakHour: string;
  daysSuffix: string;
  langToggleAria: string;
  orientationToggleAria: string;
  posterYouAreThe: string;
  posterStatSessions: string;
  posterStatMessages: string;
  posterStatToolCalls: string;
  posterStatDaysActive: string;
  posterStatLongestStreak: string;
  posterStatTokens: string;
  posterTopTools: string;
  posterMostBuiltIn: string;
  posterPeakHourLabel: string;
  posterFooterDisclaimer: string;
  dateRangeJoiner: string;
}

export const STRINGS: Record<Locale, Dict> = {
  en: {
    badge: '100% local · nothing uploaded',
    heroTitleLine1: 'Your year with Claude Code,',
    heroTitleLine2: 'as a poster.',
    ledeBefore: 'Scans your local ',
    ledeAfter:
      ' session history: sessions, tool calls, streaks, your most active hour. Turns it into a shareable image. Nothing is sent anywhere.',
    portrait: 'Portrait',
    landscape: 'Landscape',
    downloadBtn: 'Download PNG',
    loadingText: 'scanning local history…',
    emptyState: 'No Claude Code history found on this machine yet. Use Claude Code a bit, then reload this page.',
    loadError: 'Failed to load local Claude Code history.',
    footerDisclaimer:
      "Fan-made, unofficial. Not affiliated with or endorsed by Anthropic. Reads only local session files on this machine. See the README for exactly what's parsed.",
    statSessions: 'Sessions',
    statMessages: 'Messages',
    statToolCalls: 'Tool calls',
    statDaysActive: 'Days active',
    statLongestStreak: 'Longest streak',
    statPeakHour: 'Peak hour',
    daysSuffix: 'days',
    langToggleAria: 'Language',
    orientationToggleAria: 'Poster orientation',
    posterYouAreThe: 'YOU ARE THE',
    posterStatSessions: 'SESSIONS',
    posterStatMessages: 'MESSAGES',
    posterStatToolCalls: 'TOOL CALLS',
    posterStatDaysActive: 'DAYS ACTIVE',
    posterStatLongestStreak: 'LONGEST STREAK',
    posterStatTokens: 'TOKENS GENERATED',
    posterTopTools: 'TOP TOOLS',
    posterMostBuiltIn: 'MOST BUILT IN',
    posterPeakHourLabel: 'PEAK HOUR',
    posterFooterDisclaimer: 'GENERATED LOCALLY · NOT AFFILIATED WITH ANTHROPIC',
    dateRangeJoiner: 'to',
  },
  pt: {
    badge: '100% local · nada é enviado',
    heroTitleLine1: 'Seu ano com o Claude Code,',
    heroTitleLine2: 'em forma de poster.',
    ledeBefore: 'Varre seu histórico local em ',
    ledeAfter:
      ': sessões, chamadas de ferramenta, sequências de dias ativos, seu horário mais ativo. Transforma tudo numa imagem pra compartilhar. Nada é enviado pra fora.',
    portrait: 'Retrato',
    landscape: 'Paisagem',
    downloadBtn: 'Baixar PNG',
    loadingText: 'varrendo histórico local…',
    emptyState: 'Nenhum histórico do Claude Code encontrado nessa máquina ainda. Usa o Claude Code um pouco e recarrega essa página.',
    loadError: 'Falha ao carregar o histórico local do Claude Code.',
    footerDisclaimer:
      'Feito por fã, não oficial. Sem afiliação ou endosso da Anthropic. Lê só os arquivos de sessão locais dessa máquina. Veja o README pra saber exatamente o que é lido.',
    statSessions: 'Sessões',
    statMessages: 'Mensagens',
    statToolCalls: 'Chamadas de ferramenta',
    statDaysActive: 'Dias ativos',
    statLongestStreak: 'Maior sequência',
    statPeakHour: 'Horário de pico',
    daysSuffix: 'dias',
    langToggleAria: 'Idioma',
    orientationToggleAria: 'Orientação do poster',
    posterYouAreThe: 'VOCÊ É',
    posterStatSessions: 'SESSÕES',
    posterStatMessages: 'MENSAGENS',
    posterStatToolCalls: 'CHAMADAS DE FERRAMENTA',
    posterStatDaysActive: 'DIAS ATIVOS',
    posterStatLongestStreak: 'MAIOR SEQUÊNCIA',
    posterStatTokens: 'TOKENS GERADOS',
    posterTopTools: 'TOP FERRAMENTAS',
    posterMostBuiltIn: 'MAIS CONSTRUÍDO EM',
    posterPeakHourLabel: 'PICO ÀS',
    posterFooterDisclaimer: 'GERADO LOCALMENTE · SEM AFILIAÇÃO COM A ANTHROPIC',
    dateRangeJoiner: 'a',
  },
};

export type PersonaKey =
  | 'NIGHT_OWL'
  | 'AGENT_DISPATCHER'
  | 'BASH_WHISPERER'
  | 'PRECISION_EDITOR'
  | 'DAILY_DRIVER'
  | 'POWER_USER'
  | 'STEADY_BUILDER'
  | 'NEWCOMER';

export const PERSONAS: Record<PersonaKey, Record<Locale, { label: string; line: string }>> = {
  NIGHT_OWL: {
    en: { label: 'Night Owl', line: 'Your best code happens after midnight.' },
    pt: { label: 'Coruja Noturna', line: 'Seu código de verdade sai depois da meia-noite.' },
  },
  AGENT_DISPATCHER: {
    en: { label: 'Agent Dispatcher', line: 'You delegate. Subagents do the typing.' },
    pt: { label: 'Comandante de Agentes', line: 'Você delega. Os subagentes é que digitam.' },
  },
  BASH_WHISPERER: {
    en: { label: 'Bash Whisperer', line: 'The terminal is your real editor.' },
    pt: { label: 'Sussurrador de Bash', line: 'O terminal é seu editor de verdade.' },
  },
  PRECISION_EDITOR: {
    en: { label: 'Precision Editor', line: 'Surgical diffs, not full rewrites.' },
    pt: { label: 'Editor de Precisão', line: 'Diffs cirúrgicos, nunca reescrita inteira.' },
  },
  DAILY_DRIVER: {
    en: { label: 'Daily Driver', line: 'Claude Code is just part of your day now.' },
    pt: { label: 'Parceiro de Todo Dia', line: 'Claude Code já virou rotina.' },
  },
  POWER_USER: {
    en: { label: 'Power User', line: 'Five hundred sessions and counting.' },
    pt: { label: 'Usuário Avançado', line: 'Quinhentas sessões e contando.' },
  },
  STEADY_BUILDER: {
    en: { label: 'Steady Builder', line: 'Consistent work, one session at a time.' },
    pt: { label: 'Construtor Constante', line: 'Trabalho consistente, uma sessão de cada vez.' },
  },
  NEWCOMER: {
    en: { label: 'Newcomer', line: 'No Claude Code history found on this machine yet.' },
    pt: { label: 'Novato', line: 'Nenhum histórico do Claude Code encontrado nessa máquina ainda.' },
  },
};

export const WEEKDAY_PLURAL: Record<Locale, string[]> = {
  en: ['SUNDAYS', 'MONDAYS', 'TUESDAYS', 'WEDNESDAYS', 'THURSDAYS', 'FRIDAYS', 'SATURDAYS'],
  pt: ['DOMINGOS', 'SEGUNDAS', 'TERÇAS', 'QUARTAS', 'QUINTAS', 'SEXTAS', 'SÁBADOS'],
};
