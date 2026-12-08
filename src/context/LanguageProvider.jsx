// src/context/LanguageProvider.jsx
import { useEffect, useState } from 'react';
import { LanguageContext } from './LanguageContext';
import { en } from '../data/locales/en';
import { ptBR } from '../data/locales/ptBR';

const STORAGE_KEY = 'tactical_portfolio_lang';
const LOCALES = { en, 'pt-BR': ptBR };

/**
 * Determines the initial language:
 * 1. Checks if the visitor previously picked a language in localStorage.
 * 2. Otherwise detects the browser's native language (defaults to pt-BR for Portuguese speakers).
 */

function detectInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt-BR') return saved;
  } catch {
    // Ignore storage errors in strict privacy browsers
  }

  const browserLang = navigator.language?.toLowerCase() || '';
  return browserLang.startsWith('pt') ? 'pt-BR' : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitialLanguage);
  const content = LOCALES[lang];

  /**
   * Synchronize external browser side effects whenever `lang` changes:
   * - Persist preference in localStorage
   * - Update <html lang="..."> for screen readers & SEO
   * - Update the browser tab title
   */

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Fail gracefully if storage is disabled
    }
    document.documentElement.lang = lang;
    document.title = content.meta.pageTitle;
  }, [lang, content.meta.pageTitle]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, content }}>
      {children}
    </LanguageContext.Provider>
  );
}
