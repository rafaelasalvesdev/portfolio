// src/components/TopTelemetryBar.jsx
import { useEffect, useState } from 'react';
import { FileDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import LanguageToggle from './ui/LanguageToggle';

function formatClock(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

export default function TopTelemetryBar() {
  const { content } = useLanguage();
  const { topBar, profile } = content;
  const [timeString, setTimeString] = useState(() => formatClock(new Date()));

  // Update the HUD clock every 30 seconds without unnecessary re-renders
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeString(formatClock(new Date()));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sticky top-0 z-40 border-b border-signal-orange/60 bg-void/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Left: Unit identifier linking back to top */}
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-bone uppercase transition hover:text-signal-orange"
        >
          <span
            className="inline-block h-2.5 w-2.5 rotate-45 bg-signal-orange"
            aria-hidden="true"
          />
          <span className="truncate max-w-[170px] sm:max-w-none">{topBar.unitLabel}</span>
        </a>

        {/* Right: Telemetry clock, availability dot, Resume link, EN/PT toggle */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden items-center gap-3 font-mono text-[11px] text-ash md:flex">
            <span className="flex items-center gap-1.5 border border-gridline bg-chassis px-2.5 py-1">
              <span
                className="h-1.5 w-1.5 rounded-full bg-status-online text-status-online animate-led-blink"
                aria-hidden="true"
              />
              <span className="text-bone">{topBar.statusNominal}</span>
            </span>
            <span className="border border-gridline bg-chassis px-2.5 py-1 text-bone">
              {timeString}
            </span>
          </div>

          <a
            href={profile.resumeUrl}
            download
            className="hidden items-center gap-1.5 border border-signal-orange bg-signal-orange/15 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-bone transition hover:bg-signal-orange hover:text-void sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{topBar.resumeShort}</span>
          </a>

          <LanguageToggle />
        </div>
      </div>
    </div>
  );
}
