// src/components/ui/LanguageToggle.jsx
import { Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * High-contrast EN / PT-BR toggle styled after the reference terminal tabs.
 * Uses `aria-pressed` so screen readers announce the currently active language.
 */
export default function LanguageToggle() {
  const { lang, setLang, content } = useLanguage();

  return (
    <div
      role="group"
      aria-label={content.topBar.languageSelectorLabel}
      className="inline-flex items-center border border-gridline-strong bg-void font-mono text-[11px]"
    >
      <span className="hidden items-center px-2 text-ash sm:inline-flex" aria-hidden="true">
        <Globe className="h-3.5 w-3.5" />
      </span>

      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`cursor-pointer px-2.5 py-1 font-bold tracking-wider transition ${
          lang === 'en'
            ? 'bg-bone text-void'
            : 'bg-signal-orange/15 text-ash hover:bg-signal-orange hover:text-void'
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLang('pt-BR')}
        aria-pressed={lang === 'pt-BR'}
        className={`cursor-pointer border-l border-gridline-strong px-2.5 py-1 font-bold tracking-wider transition ${
          lang === 'pt-BR'
            ? 'bg-bone text-void'
            : 'bg-signal-orange/15 text-ash hover:bg-signal-orange hover:text-void'
        }`}
      >
        PT-BR
      </button>
    </div>
  );
}
