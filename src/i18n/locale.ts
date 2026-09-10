export type Locale = 'en' | 'pt';

const STORAGE_KEY = 'ccw_locale';
const EVENT_NAME = 'ccw:locale-change';

export function getLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'pt') return stored;
  } catch {
    // localStorage unavailable (private mode, blocked storage): fall back to default
  }
  return 'en';
}

export function setLocale(locale: Locale) {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // write failed, in-memory state still updates below via the event
  }
  document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  window.dispatchEvent(new CustomEvent<Locale>(EVENT_NAME, { detail: locale }));
}

export function onLocaleChange(handler: (locale: Locale) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<Locale>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
