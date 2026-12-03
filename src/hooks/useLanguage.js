// src/hooks/useLanguage.js
import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

/**
 * Custom hook that gives any component access to `{ lang, setLang, content }`.
 * Throws a clear developer error if accidentally called outside <LanguageProvider>.
 */

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a <LanguageProvider>.');
  }
  return ctx;
}
