// src/context/LanguageContext.js
import { createContext } from 'react';

/**
 * Holds the active language state (`en` or `pt-BR`) and dictionary.
 * Kept in its own file so Vite Fast Refresh only tracks components inside JSX files.
 */
export const LanguageContext = createContext(null);
