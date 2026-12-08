// src/components/HeroUnit.jsx
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, FileDown, Mail } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons';

// Repeating SVG wave paths (width 1200 = exact 2x loop of the 600px viewBox for seamless scrolling)
const PRIMARY_WAVE_PATH =
  'M0 32 Q 15 8 30 32 T 60 32 T 90 32 T 120 32 T 150 32 T 180 32 T 210 32 T 240 32 T 270 32 T 300 32 T 330 32 T 360 32 T 390 32 T 420 32 T 450 32 T 480 32 T 510 32 T 540 32 T 570 32 T 600 32 T 630 32 T 660 32 T 690 32 T 720 32 T 750 32 T 780 32 T 810 32 T 840 32 T 870 32 T 900 32 T 930 32 T 960 32 T 990 32 T 1020 32 T 1050 32 T 1080 32 T 1110 32 T 1140 32 T 1170 32 T 1200 32';

const SECONDARY_WAVE_PATH =
  'M0 32 Q 25 14 50 32 T 100 32 T 150 32 T 200 32 T 250 32 T 300 32 T 350 32 T 400 32 T 450 32 T 500 32 T 550 32 T 600 32 T 650 32 T 700 32 T 750 32 T 800 32 T 850 32 T 900 32 T 950 32 T 1000 32 T 1050 32 T 1100 32 T 1150 32 T 1200 32';

const STATIC_BURST_PATH =
  'M0 32 L 20 12 L 40 50 L 65 18 L 90 48 L 120 10 L 150 54 L 185 16 L 215 46 L 250 14 L 285 52 L 320 20 L 355 48 L 390 10 L 425 54 L 460 18 L 495 46 L 530 12 L 565 50 L 600 32';

export default function HeroUnit() {
  const { content } = useLanguage();
  const { hero, profile } = content;
  const stations = hero.stations;

  const [stationIndex, setStationIndex] = useState(0);
  const [isTuning, setIsTuning] = useState(false);
  const [autoScan, setAutoScan] = useState(true);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState(null);
  const tuningTimerRef = useRef(null);

  const currentStation = stations[stationIndex] || stations[0];
  const avatarFailed = failedAvatarUrl === profile.avatarUrl;

  // Switches stations and plays a brief 380ms static/tuning transition
  const tuneToStation = useCallback((nextIndex) => {
    setStationIndex(nextIndex);
    setIsTuning(true);
    clearTimeout(tuningTimerRef.current);
    tuningTimerRef.current = setTimeout(() => {
      setIsTuning(false);
    }, 380);
  }, []);

  // Clean up any active tuning timeout on unmount
  useEffect(() => {
    return () => clearTimeout(tuningTimerRef.current);
  }, []);

  // Auto-cycle through radio stations every 7.5 seconds while AUTO is enabled
  // Resets the countdown whenever the active station changes manually
  useEffect(() => {
    if (!autoScan || stations.length < 2) return;

    const timer = setTimeout(() => {
      tuneToStation((stationIndex + 1) % stations.length);
    }, 7500);

    return () => clearTimeout(timer);
  }, [autoScan, stationIndex, stations.length, tuneToStation]);

  const handleManualTune = (index) => {
    if (index === stationIndex) return;
    tuneToStation(index);
  };

  return (
    <header id="top" className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 md:pt-14">
      {/* Main Hero Grid: Intro Dossier (Left) + Framed Portrait (Right) */}
      <div className="grid grid-cols-1 gap-8 border border-gridline-strong bg-chassis/95 p-6 crt-scanlines sm:p-8 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Identity, Pitch & Primary CTAs */}
        <div className="lg:col-span-8">
          <span className="inline-block bg-signal-orange px-3 py-1 font-mono text-[11px] font-bold tracking-[0.2em] text-bone uppercase">
            {hero.badge}
          </span>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-wider text-bone uppercase sm:text-5xl md:text-6xl">
            {hero.name}
          </h1>

          <p className="mt-2 font-mono text-xs tracking-[0.18em] text-ash uppercase">
            + {hero.subline}
          </p>

          {/* Status & Elevator Pitch Box with Blinking ONLINE Indicator */}
          <div className="mt-6 border border-gridline-strong bg-void/90 p-4">
            <div className="mb-2 flex items-center justify-between border-b border-gridline pb-2 font-mono text-[10px] tracking-widest uppercase">
              <span className="text-ash">{hero.statusCardLabel}</span>
              <span className="flex items-center gap-1.5 text-status-online">
                <span
                  className="h-2 w-2 rounded-full bg-status-online text-status-online animate-led-blink"
                  aria-hidden="true"
                />
                <span className="animate-status-flicker font-bold">{hero.statusBadge}</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-bone/90 sm:text-base">{hero.pitch}</p>
          </div>

          {/* Quick Telemetry Strip (Availability + Location) */}
          <div className="mt-4 grid grid-cols-1 gap-2 font-mono text-[11px] sm:grid-cols-2">
            <div className="flex items-center justify-between border border-gridline bg-panel px-3 py-2">
              <span className="bg-bone px-1.5 py-0.5 font-bold text-void">
                {hero.availabilityLabel}
              </span>
              <span className="text-bone">{hero.availabilityValue}</span>
            </div>
            <div className="flex items-center justify-between border border-gridline bg-panel px-3 py-2">
              <span className="text-ash">{hero.locationLabel}</span>
              <span className="text-bone">{hero.locationValue}</span>
            </div>
          </div>

          {/* Primary Actions & Tactical Social Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-signal-orange px-5 py-2.5 font-mono text-xs font-bold tracking-widest text-bone uppercase transition hover:bg-signal-orange-hover"
            >
              <span>{hero.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 border border-bone bg-void px-5 py-2.5 font-mono text-xs font-bold tracking-widest text-bone uppercase transition hover:bg-bone hover:text-void"
            >
              <FileDown className="h-4 w-4" />
              <span>{hero.ctaResume}</span>
            </a>

            <div className="flex items-center gap-2 sm:ml-auto">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="border border-gridline-strong bg-void p-2.5 text-ash transition hover:border-signal-orange hover:text-signal-orange"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="border border-gridline-strong bg-void p-2.5 text-ash transition hover:border-signal-orange hover:text-signal-orange"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                aria-label={content.contact.emailLabel}
                className="border border-gridline-strong bg-void p-2.5 text-ash transition hover:border-signal-orange hover:text-signal-orange"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: ID Photo Frame with Tactical Corner Brackets */}
        <div className="lg:col-span-4">
          <div className="relative border border-signal-orange/60 bg-void p-3">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 border-t-2 border-l-2 border-bone"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 -right-1 h-3 w-3 border-t-2 border-r-2 border-bone"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 -left-1 h-3 w-3 border-b-2 border-l-2 border-bone"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -bottom-1 h-3 w-3 border-r-2 border-b-2 border-bone"
            />

            <div className="relative aspect-4/5 w-full overflow-hidden border border-gridline bg-panel">
              {!avatarFailed ? (
                <img
                  src={profile.avatarUrl}
                  alt={hero.name}
                  onError={() => setFailedAvatarUrl(profile.avatarUrl)}
                  className="relative z-10 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center font-mono">
                  <span className="border border-signal-orange/50 px-3 py-1 text-xs font-bold text-signal-orange">
                    {profile.unitCode}
                  </span>
                  <span className="text-[10px] tracking-widest text-ash">{hero.portraitHint}</span>
                </div>
              )}
            </div>

            <div className="mt-3 border-t border-gridline pt-2 text-center font-mono">
              <p className="text-[11px] font-bold tracking-widest text-bone uppercase">
                {profile.unitCode}
              </p>
              <p className="mt-0.5 text-[10px] text-ash">{hero.portraitCaption}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Live Radio Receiver & Fluctuating Oscilloscope */}
      <div className="mt-6 border border-signal-orange bg-void">
        <div className="h-1.5 w-full bg-signal-orange" />

        <div className="grid grid-cols-1 items-center gap-4 border-b border-signal-orange/40 p-4 md:grid-cols-12">
          {/* Digital Frequency Readout & Blinking SIGNAL LOCKED */}
          <div className="md:col-span-3">
            <div className="flex items-center justify-between bg-bone px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-void uppercase">
              <span>{hero.receiverSector}</span>
              <button
                type="button"
                onClick={() => setAutoScan((prev) => !prev)}
                aria-pressed={autoScan}
                className="cursor-pointer bg-void px-1.5 py-0.5 text-[9px] text-bone transition hover:bg-signal-orange"
              >
                {autoScan ? hero.autoScanOn : hero.autoScanOff}
              </button>
            </div>

            <div className="mt-1.5 flex items-baseline justify-between border border-gridline-strong bg-chassis px-3 py-2 font-mono">
              <span
                className={`text-2xl font-bold tracking-wider transition-opacity ${
                  isTuning ? 'text-bone opacity-50' : 'text-signal-orange'
                }`}
              >
                {currentStation.frequency}
              </span>
              <span className="text-[10px] text-ash">KHZ</span>
            </div>

            <p
              className={`mt-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider uppercase ${
                isTuning ? 'text-signal-orange' : 'text-telemetry'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full animate-led-blink ${
                  isTuning ? 'bg-signal-orange text-signal-orange' : 'bg-telemetry text-telemetry'
                }`}
                aria-hidden="true"
              />
              <span className="animate-status-flicker">
                {isTuning ? hero.signalTuning : hero.signalLocked}
              </span>
            </p>
          </div>

          {/* Animated Oscilloscope & Clickable Station Presets */}
          <div className="md:col-span-7">
            <div className="relative overflow-hidden border border-gridline-strong bg-chassis px-3 pt-7 pb-3">
              {/* Clickable Station Markers along the top dial */}
              <div className="absolute top-1.5 right-3 left-3 z-20 flex items-center justify-around">
                {stations.map((station, idx) => {
                  const isActive = idx === stationIndex;
                  return (
                    <button
                      key={station.channel}
                      type="button"
                      onClick={() => handleManualTune(idx)}
                      aria-pressed={isActive}
                      className={`cursor-pointer border px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider transition ${
                        isActive
                          ? 'border-signal-orange bg-signal-orange text-bone'
                          : 'border-gridline-strong bg-void text-ash hover:border-signal-orange hover:text-bone'
                      }`}
                    >
                      {station.channel}
                    </button>
                  );
                })}
              </div>

              {/* Sliding Vertical Red Tuner Needle */}
              <span
                aria-hidden="true"
                style={{ left: `${currentStation.dialPercent}%` }}
                className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-signal-orange shadow-[0_0_8px_#c81e2b] transition-all duration-500 ease-out"
              />

              {/* Dual-Layer Flowing & Fluctuating Soundwaves */}
              <div className="relative h-14 w-full overflow-hidden" aria-hidden="true">
                {isTuning ? (
                  <svg
                    viewBox="0 0 600 64"
                    className="h-full w-full oscilloscope-static"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path
                      d={STATIC_BURST_PATH}
                      className="stroke-signal-orange"
                      strokeWidth="1.75"
                    />
                  </svg>
                ) : (
                  <div className="relative h-full w-full oscilloscope-fluctuate">
                    {/* Secondary harmonic wave (slower, fainter interference) */}
                    <svg
                      viewBox="0 0 1200 64"
                      style={{ '--wave-speed-alt': '5.4s' }}
                      className="absolute inset-0 h-full opacity-35 oscilloscope-track-secondary"
                      preserveAspectRatio="none"
                      fill="none"
                    >
                      <path d={SECONDARY_WAVE_PATH} className="stroke-bone" strokeWidth="1.25" />
                    </svg>

                    {/* Primary carrier wave */}
                    <svg
                      viewBox="0 0 1200 64"
                      style={{ '--wave-speed': currentStation.waveSpeed }}
                      className="absolute inset-0 h-full oscilloscope-track"
                      preserveAspectRatio="none"
                      fill="none"
                    >
                      <path
                        d={PRIMARY_WAVE_PATH}
                        className="stroke-signal-orange"
                        strokeWidth="2.2"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Rotating Hardware Tuner Knob */}
          <div className="hidden flex-col items-center justify-center md:col-span-2 md:flex">
            <button
              type="button"
              onClick={() => tuneToStation((stationIndex + 1) % stations.length)}
              aria-label={`${hero.nextStationLabel} (${currentStation.channel})`}
              title={hero.tunerTitle}
              className="group relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-gridline-strong bg-chassis transition hover:border-signal-orange"
            >
              <span
                aria-hidden="true"
                style={{ transform: `rotate(${currentStation.knobDeg}deg)` }}
                className="flex h-12 w-12 items-start justify-center rounded-full border border-gridline bg-void pt-1.5 transition-transform duration-500 ease-out"
              >
                <span className="h-3 w-1 rounded-full bg-signal-orange shadow-[0_0_6px_#c81e2b]" />
              </span>
            </button>
            <span className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-ash uppercase">
              {hero.tunerLabel}
            </span>
          </div>
        </div>

        {/* Live Transcription Readout Row */}
        <div
          aria-live="polite"
          className="flex flex-col items-start gap-3 p-3 sm:flex-row sm:items-center"
        >
          <span className="shrink-0 bg-signal-orange px-3 py-1.5 font-mono text-[10px] font-bold tracking-widest text-bone uppercase">
            {hero.transcriptionLabel} // {currentStation.channel}
          </span>
          <p
            className={`font-mono text-xs transition-opacity duration-200 sm:text-sm ${
              isTuning ? 'text-ash opacity-40' : 'text-bone/90 opacity-100'
            }`}
          >
            <span className="mr-2 text-signal-orange">▸</span>
            {currentStation.message}
          </p>
        </div>
      </div>
    </header>
  );
}
