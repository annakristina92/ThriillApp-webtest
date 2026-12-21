import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from './locales/en';
import lt from './locales/lt';
import fr from './locales/fr';
import es from './locales/es';
import it from './locales/it';
import pt from './locales/pt';
import de from './locales/de';
import el from './locales/el';
import ko from './locales/ko';
import ja from './locales/ja';

// The website's languages, in the order they appear in the language menu. Each name is
// written in its own language, so a visitor can always find theirs.
export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'lt', name: 'Lietuvių' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'de', name: 'Deutsch' },
  { code: 'el', name: 'Ελληνικά' },
  { code: 'ko', name: '한국어' },
  { code: 'ja', name: '日本語' },
];

const TEXTS = { en, lt, fr, es, it, pt, de, el, ko, ja };
const STORAGE_KEY = 'thriill-lang';
const isSupported = (code) => Boolean(code && TEXTS[code]);

function savedLanguage() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Which language to show first:
// 1. ?lang=fr in the address (handy for sharing a link in one language),
// 2. the language the visitor picked here before,
// 3. the browser's own language (pt-BR → pt, de-CH → de, …),
// 4. English.
function initialLanguage() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isSupported(fromUrl)) return fromUrl;
  const saved = savedLanguage();
  if (isSupported(saved)) return saved;
  const browser = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])
    .map((tag) => String(tag).slice(0, 2).toLowerCase())
    .find(isSupported);
  return browser || 'en';
}

// Fills {{name}} placeholders.
function fill(text, vars) {
  if (!vars) return text;
  return text.replace(/\{\{(\w+)\}\}/g, (match, name) => (name in vars ? vars[name] : match));
}

const I18nContext = createContext({ lang: 'en', setLang: () => {}, t: (key, vars) => fill(en[key] ?? key, vars) });

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLanguage);

  const setLang = useCallback((code) => {
    if (!isSupported(code)) return;
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Private browsing: the choice just isn't remembered.
    }
    // Keep a ?lang= already in the address in step, so a copied link opens in the
    // language on screen.
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', code);
      window.history.replaceState(window.history.state, '', url);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const texts = TEXTS[lang];
    // A missing translation falls back to English, never to an empty space.
    const t = (key, vars) => fill(texts[key] ?? en[key] ?? key, vars);
    return { lang, setLang, t };
  }, [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

// The language menu: a plain <select>, so phones show their own list picker.
export function LanguagePicker({ className = '', id = 'language-picker' }) {
  const { lang, setLang, t } = useI18n();
  return (
    <label className={`lang-picker ${className}`.trim()} htmlFor={id}>
      <span className="lang-picker-globe" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
      </span>
      <span className="lang-picker-code" aria-hidden="true">{lang.toUpperCase()}</span>
      <select id={id} value={lang} aria-label={t('LANGUAGE')} onChange={(e) => setLang(e.target.value)}>
        {LANGUAGES.map((language) => (
          <option key={language.code} value={language.code} lang={language.code}>
            {language.name}
          </option>
        ))}
      </select>
    </label>
  );
}
