import './style.css';
import type { WrappedStats } from './types';
import { renderWrappedPoster, type Orientation } from './services/canvas-renderer';
import { downloadPoster, showEmptyState, showError, showLoading } from './utils/ui-utils';
import { compactNumber, formatHour } from './utils/format-utils';
import { t, getLocale, setLocale, onLocaleChange, type Locale } from './i18n';

let currentStats: WrappedStats | null = null;
let currentOrientation: Orientation = 'portrait';

const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;
const statList = document.getElementById('statList') as HTMLDListElement;
const heroTitle = document.getElementById('heroTitle') as HTMLHeadingElement;
const lede = document.getElementById('lede') as HTMLParagraphElement;
const badgeText = document.getElementById('badgeText') as HTMLSpanElement;
const portraitBtn = document.getElementById('portraitBtn') as HTMLButtonElement;
const landscapeBtn = document.getElementById('landscapeBtn') as HTMLButtonElement;
const loadingText = document.getElementById('loadingText') as HTMLSpanElement;
const emptyState = document.getElementById('emptyState') as HTMLDivElement;
const errorMessage = document.getElementById('errorMessage') as HTMLDivElement;
const footerText = document.getElementById('footerText') as HTMLElement;
const langToggle = document.getElementById('langToggle') as HTMLDivElement;
const orientationToggle = document.getElementById('orientationToggle') as HTMLDivElement;

function renderStatList(data: WrappedStats) {
  const locale = getLocale();
  const entries: Array<[string, string]> = [
    [t('statSessions'), compactNumber(data.totalSessions)],
    [t('statMessages'), compactNumber(data.totalMessages)],
    [t('statToolCalls'), compactNumber(data.totalToolCalls)],
    [t('statDaysActive'), compactNumber(data.daysActive)],
    [t('statLongestStreak'), `${data.longestStreak} ${t('daysSuffix')}`],
    [t('statPeakHour'), formatHour(data.mostActiveHour, locale)],
  ];
  statList.innerHTML = entries
    .map(([label, value]) => `<div class="stat"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join('');
}

function applyStaticText() {
  const locale = getLocale();
  downloadBtn.textContent = t('downloadBtn');
  badgeText.textContent = t('badge');
  heroTitle.innerHTML = `${t('heroTitleLine1')}<br />${t('heroTitleLine2')}`;
  lede.innerHTML = `${t('ledeBefore')}<code>~/.claude/projects</code>${t('ledeAfter')}`;
  portraitBtn.textContent = t('portrait');
  landscapeBtn.textContent = t('landscape');
  loadingText.textContent = t('loadingText');
  emptyState.textContent = t('emptyState');
  errorMessage.textContent = t('loadError');
  footerText.textContent = t('footerDisclaimer');
  langToggle.setAttribute('aria-label', t('langToggleAria'));
  orientationToggle.setAttribute('aria-label', t('orientationToggleAria'));
  langToggle.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
    const active = btn.dataset.locale === locale;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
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
  document.documentElement.lang = getLocale() === 'pt' ? 'pt-BR' : 'en';
  applyStaticText();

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
    downloadBtn.disabled = false;
  } catch {
    showError(t('loadError'));
  } finally {
    showLoading(false);
  }
}

document.querySelectorAll<HTMLButtonElement>('.orient-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll<HTMLButtonElement>('.orient-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    currentOrientation = btn.dataset.orientation as Orientation;
    render();
  });
});

langToggle.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLocale(btn.dataset.locale as Locale));
});

onLocaleChange(() => {
  applyStaticText();
  if (currentStats) {
    if (currentStats.hasData) renderStatList(currentStats);
    render();
  }
});

downloadBtn.addEventListener('click', () => {
  if (!canvas.width) return;
  downloadPoster(canvas, currentOrientation);
});

init();
