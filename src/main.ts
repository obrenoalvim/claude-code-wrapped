import './style.css';
import type { WrappedStats } from './types';
import { renderWrappedPoster, type Orientation } from './services/canvas-renderer';
import { downloadPoster, showEmptyState, showError, showLoading } from './utils/ui-utils';
import { compactNumber, formatHour } from './utils/format-utils';

let currentStats: WrappedStats | null = null;
let currentOrientation: Orientation = 'portrait';

const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;
const statList = document.getElementById('statList') as HTMLDListElement;

function renderStatList(data: WrappedStats) {
  const entries: Array<[string, string]> = [
    ['Sessions', compactNumber(data.totalSessions)],
    ['Messages', compactNumber(data.totalMessages)],
    ['Tool calls', compactNumber(data.totalToolCalls)],
    ['Days active', compactNumber(data.daysActive)],
    ['Longest streak', `${data.longestStreak} days`],
    ['Peak hour', formatHour(data.mostActiveHour)],
  ];
  statList.innerHTML = entries
    .map(([label, value]) => `<div class="stat"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join('');
}

async function waitForFonts() {
  try {
    await Promise.all([
      document.fonts.load('800 italic 108px Fraunces'),
      document.fonts.load('700 64px Fraunces'),
      document.fonts.load('600 22px "JetBrains Mono"'),
    ]);
    await document.fonts.ready;
  } catch {
    // fonts API not available or failed — canvas falls back to system fonts, still renders
  }
}

function render() {
  if (!currentStats) return;
  renderWrappedPoster(canvas, currentStats, currentOrientation);
}

async function init() {
  showLoading(true);
  try {
    const res = await fetch('/api/stats');
    if (!res.ok) throw new Error(`stats request failed (${res.status})`);
    const data: WrappedStats = await res.json();
    currentStats = data;

    if (!data.hasData) {
      showEmptyState(true);
      downloadBtn.disabled = true;
      return;
    }

    await waitForFonts();
    renderStatList(data);
    render();
  } catch (err) {
    showError(err instanceof Error ? err.message : 'Failed to load local Claude Code history.');
  } finally {
    showLoading(false);
  }
}

document.querySelectorAll<HTMLButtonElement>('.orient-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.orient-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentOrientation = btn.dataset.orientation as Orientation;
    render();
  });
});

downloadBtn.addEventListener('click', () => {
  if (!canvas.width) return;
  downloadPoster(canvas, currentOrientation);
});

init();
