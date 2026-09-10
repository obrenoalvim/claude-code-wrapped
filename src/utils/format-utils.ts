export function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine + word + ' ';
    if (ctx.measureText(testLine).width > maxWidth && currentLine !== '') {
      lines.push(currentLine.trim());
      currentLine = word + ' ';
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine.trim() !== '') lines.push(currentLine.trim());
  return lines;
}

export function compactNumber(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

export function shortenToolName(name: string): string {
  if (name.startsWith('mcp__')) {
    const parts = name.split('__');
    name = parts[parts.length - 1] || name;
  }
  const upper = name.toUpperCase();
  return upper.length > 16 ? upper.slice(0, 15) + '…' : upper;
}

import type { Locale } from '../i18n/locale';

export function formatHour(hour: number, locale: Locale = 'en'): string {
  if (locale === 'pt') return `${hour}h`;
  const h = hour % 12 === 0 ? 12 : hour % 12;
  const suffix = hour < 12 ? 'AM' : 'PM';
  return `${h} ${suffix}`;
}

export function formatDateRange(startIso: string | null, endIso: string | null, locale: Locale = 'en'): string {
  if (!startIso || !endIso) return '';
  const start = new Date(startIso);
  const end = new Date(endIso);
  const localeTag = locale === 'pt' ? 'pt-BR' : 'en-US';
  const joiner = locale === 'pt' ? 'a' : 'to';
  const fmt = (d: Date) => d.toLocaleDateString(localeTag, { month: 'short', year: 'numeric' });
  return `${fmt(start)} ${joiner} ${fmt(end)}`;
}
