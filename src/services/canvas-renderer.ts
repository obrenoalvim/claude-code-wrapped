import type { WrappedStats } from '../types';
import { COLOR, FONT, PORTRAIT_SIZE, LANDSCAPE_SIZE, TOOL_ICON_LABEL } from '../config';
import { compactNumber, formatDateRange, formatHour, shortenToolName, wrapText } from '../utils/format-utils';
import { hexToRgba } from '../utils/color-utils';
import { t, getLocale, personaText, weekdayPlural, type Locale } from '../i18n';

export type Orientation = 'portrait' | 'landscape';

interface StatTile {
  label: string;
  value: string;
}

function buildTiles(data: WrappedStats): StatTile[] {
  return [
    { label: t('posterStatSessions'), value: compactNumber(data.totalSessions) },
    { label: t('posterStatMessages'), value: compactNumber(data.totalMessages) },
    { label: t('posterStatToolCalls'), value: compactNumber(data.totalToolCalls) },
    { label: t('posterStatDaysActive'), value: compactNumber(data.daysActive) },
    { label: t('posterStatLongestStreak'), value: `${data.longestStreak}d` },
    { label: t('posterStatTokens'), value: compactNumber(data.totalTokens) },
  ];
}

function drawBackground(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.15, 0, w * 0.5, h * 0.5, h * 0.9);
  grad.addColorStop(0, COLOR.BG_SOFT);
  grad.addColorStop(1, COLOR.BG);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function drawGrain(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const dots = Math.floor((w * h) / 2600);
  ctx.save();
  for (let i = 0; i < dots; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const a = Math.random() * 0.035;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.restore();
}

function drawWatermark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((-7 * Math.PI) / 180);
  ctx.font = `700 ${size}px ${FONT.MONO}`;
  ctx.fillStyle = hexToRgba(COLOR.CORAL, 0.07);
  ctx.textBaseline = 'middle';
  ctx.fillText('{ }', 0, 0);
  ctx.restore();
}

function drawHeader(
  ctx: CanvasRenderingContext2D,
  data: WrappedStats,
  x: number,
  y: number,
  align: CanvasTextAlign,
  locale: Locale
) {
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.font = `600 26px ${FONT.MONO}`;
  ctx.fillStyle = COLOR.CORAL;
  ctx.fillText('CLAUDE CODE WRAPPED', x, y);

  ctx.font = `400 22px ${FONT.MONO}`;
  ctx.fillStyle = COLOR.CREAM_DIM;
  ctx.fillText(formatDateRange(data.firstSessionDate, data.lastSessionDate, locale), x, y + 34);
}

function drawPersona(
  ctx: CanvasRenderingContext2D,
  data: WrappedStats,
  x: number,
  y: number,
  maxWidth: number,
  size: number,
  locale: Locale
) {
  const persona = personaText(data.personaKey, locale);

  ctx.textAlign = 'left';
  ctx.font = `500 24px ${FONT.MONO}`;
  ctx.fillStyle = COLOR.CREAM_DIM;
  ctx.fillText(t('posterYouAreThe'), x, y);

  ctx.font = `italic 800 ${size}px ${FONT.DISPLAY}`;
  ctx.fillStyle = COLOR.CREAM;
  const lines = wrapText(ctx, persona.label.toUpperCase(), maxWidth);
  let ly = y + size * 0.95;
  for (const line of lines) {
    ctx.fillText(line, x, ly);
    ly += size * 1.02;
  }

  ctx.font = `italic 400 30px ${FONT.DISPLAY}`;
  ctx.fillStyle = COLOR.CREAM_DIM;
  ctx.fillText(persona.line, x, ly + 8);
}

function drawTileGrid(
  ctx: CanvasRenderingContext2D,
  tiles: StatTile[],
  x: number,
  y: number,
  colWidth: number,
  rowHeight: number,
  cols: number
) {
  tiles.forEach((tile, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const tx = x + col * colWidth;
    const ty = y + row * rowHeight;

    ctx.textAlign = 'left';
    ctx.font = `700 64px ${FONT.DISPLAY}`;
    ctx.fillStyle = COLOR.CREAM;
    ctx.fillText(tile.value, tx, ty);

    ctx.font = `600 20px ${FONT.MONO}`;
    ctx.fillStyle = COLOR.CORAL;
    ctx.fillText(tile.label, tx, ty + 30);

    if (col < cols - 1) {
      ctx.strokeStyle = COLOR.LINE;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx + colWidth - 40, ty - 70);
      ctx.lineTo(tx + colWidth - 40, ty + 40);
      ctx.stroke();
    }
  });
}

function drawToolBars(
  ctx: CanvasRenderingContext2D,
  data: WrappedStats,
  x: number,
  y: number,
  width: number,
  rowHeight: number
) {
  const tools = data.toolBreakdown.slice(0, 5);
  const max = tools.length ? tools[0].count : 1;
  const labelWidth = 200;
  const barMaxWidth = width - labelWidth - 90;

  ctx.font = `600 22px ${FONT.MONO}`;
  ctx.fillStyle = COLOR.CREAM_DIM;
  ctx.textAlign = 'left';
  ctx.fillText(t('posterTopTools'), x, y - 20);

  tools.forEach((tool, i) => {
    const ty = y + i * rowHeight;
    const label = TOOL_ICON_LABEL[tool.name] ?? shortenToolName(tool.name);
    ctx.font = `500 22px ${FONT.MONO}`;
    ctx.fillStyle = COLOR.CREAM;
    ctx.textAlign = 'left';
    ctx.fillText(label, x, ty + 16, labelWidth - 12);

    const barWidth = Math.max(6, (tool.count / max) * barMaxWidth);
    const barGrad = ctx.createLinearGradient(x + labelWidth, 0, x + labelWidth + barWidth, 0);
    barGrad.addColorStop(0, COLOR.CORAL_DIM);
    barGrad.addColorStop(1, COLOR.CORAL);
    ctx.fillStyle = barGrad;
    const barH = 22;
    roundRect(ctx, x + labelWidth, ty - barH + 6, barWidth, barH, 6);
    ctx.fill();

    ctx.font = `500 20px ${FONT.MONO}`;
    ctx.fillStyle = COLOR.CREAM_DIM;
    ctx.textAlign = 'left';
    ctx.fillText(String(tool.count), x + labelWidth + barWidth + 16, ty + 16);
  });
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawFooter(
  ctx: CanvasRenderingContext2D,
  data: WrappedStats,
  x: number,
  y: number,
  align: CanvasTextAlign,
  locale: Locale
) {
  ctx.textAlign = align;
  ctx.font = `500 20px ${FONT.MONO}`;
  ctx.fillStyle = COLOR.CREAM_DIM;
  const project = data.topProject ? `${t('posterMostBuiltIn')} ${data.topProject.toUpperCase()}` : '';
  const peak = `${t('posterPeakHourLabel')} ${formatHour(data.mostActiveHour, locale)} · ${weekdayPlural(data.mostActiveWeekdayIdx, locale)}`;
  ctx.fillText(project ? `${project} · ${peak}` : peak, x, y, ctx.canvas.width - x * 2);

  ctx.font = `400 18px ${FONT.MONO}`;
  ctx.fillStyle = COLOR.CREAM_DIM;
  ctx.globalAlpha = 0.6;
  ctx.fillText(t('posterFooterDisclaimer'), x, y + 28);
  ctx.globalAlpha = 1;
}

export function renderWrappedPoster(canvas: HTMLCanvasElement, data: WrappedStats, orientation: Orientation) {
  const ctx = canvas.getContext('2d')!;
  const size = orientation === 'portrait' ? PORTRAIT_SIZE : LANDSCAPE_SIZE;
  const locale = getLocale();
  canvas.width = size.WIDTH;
  canvas.height = size.HEIGHT;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, size.WIDTH, size.HEIGHT);

  drawBackground(ctx, size.WIDTH, size.HEIGHT);

  const tiles = buildTiles(data);

  if (orientation === 'portrait') {
    drawWatermark(ctx, 880, 260, 420);
    drawHeader(ctx, data, 90, 130, 'left', locale);
    drawPersona(ctx, data, 90, 260, 900, 108, locale);
    drawTileGrid(ctx, tiles, 90, 900, 460, 180, 2);
    drawToolBars(ctx, data, 90, 1560, 900, 62);
    drawFooter(ctx, data, 90, 1850, 'left', locale);
  } else {
    drawWatermark(ctx, 1620, 260, 360);
    drawHeader(ctx, data, 90, 120, 'left', locale);
    drawPersona(ctx, data, 90, 250, 820, 90, locale);
    drawTileGrid(ctx, tiles, 90, 760, 420, 170, 3);
    drawToolBars(ctx, data, 1120, 340, 720, 62);
    drawFooter(ctx, data, 90, 990, 'left', locale);
  }

  drawGrain(ctx, size.WIDTH, size.HEIGHT);
}
