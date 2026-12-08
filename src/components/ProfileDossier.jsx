// src/components/ProfileDossier.jsx
import { Box } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { TECH_STACK_TAGS } from '../data/shared';
import TacticalPanel from './ui/TacticalPanel';

const TOTAL_SEGMENTS = 10;

export default function ProfileDossier() {
  const { content } = useLanguage();
  const { profile, skillsSection } = content;

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pt-12 sm:px-6">
      {/* SECTION 01: PROFILE DOSSIER */}
      <section id="profile" className="scroll-mt-60 sm:scroll-mt-36">
        <TacticalPanel label={profile.panelLabel} rightText={profile.unitCode}>
          {/* Section Title Row with Isometric Cube Icon */}
          <div className="flex items-center gap-3 border-b border-gridline pb-4">
            <Box className="h-9 w-9 shrink-0 text-bone" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl font-bold tracking-wider text-bone uppercase sm:text-3xl">
                {profile.sectionTitle}
              </h2>
              <p className="font-mono text-[11px] tracking-[0.2em] text-ash uppercase">
                {profile.sectionSubtitle}
              </p>
            </div>
          </div>

          {/* High-Impact Orange Summary Callout */}
          <div className="mt-5 bg-signal-orange px-4 py-3 text-sm font-medium text-void">
            {profile.callout}
          </div>

          {/* Readable Bio Copy */}
          <div className="mt-6">
            <h3 className="font-mono text-xs font-bold tracking-[0.2em] text-signal-orange uppercase">
              {profile.bioHeading}
            </h3>
            <div className="mt-3 space-y-4 text-sm leading-relaxed text-bone/90 sm:text-base">
              {profile.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 4-Box Metadata Strip */}
          <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {profile.metadata.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 border border-gridline-strong bg-void px-3 py-2 font-mono text-xs"
              >
                <span className="text-[10px] font-bold tracking-wider text-signal-orange uppercase">
                  {item.label}
                </span>
                <span className="truncate text-bone">{item.value}</span>
              </div>
            ))}
          </div>
        </TacticalPanel>
      </section>

      {/* SECTION 02: DIAGNOSTICS / SKILL MATRIX */}
      <section id="skills" className="scroll-mt-60 sm:scroll-mt-36">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Segmented LED Equalizer Bars */}
          <TacticalPanel
            label={skillsSection.headerTitle}
            rightText={skillsSection.meterUnit}
            className="lg:col-span-7"
          >
            <p className="mb-5 font-mono text-[11px] tracking-[0.2em] text-ash uppercase">
              {skillsSection.meterTitle}
            </p>

            <div className="space-y-4">
              {skillsSection.skills.map((skill) => (
                <div key={skill.id}>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                    <span className="text-bone">{skill.name}</span>
                    <span className="text-signal-orange">
                      {String(skill.segments).padStart(2, '0')} / {TOTAL_SEGMENTS}
                    </span>
                  </div>

                  {/* 10 Discrete Equalizer Blocks */}
                  <div
                    className="grid grid-cols-10 gap-1"
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.segments}
                    aria-valuemin={0}
                    aria-valuemax={TOTAL_SEGMENTS}
                  >
                    {Array.from({ length: TOTAL_SEGMENTS }).map((_, segIndex) => {
                      const isFilled = segIndex < skill.segments;
                      const isPeak = segIndex >= 7 && isFilled;
                      return (
                        <span
                          key={segIndex}
                          className={`h-2.5 border transition-colors ${
                            isPeak
                              ? 'border-signal-orange bg-signal-orange'
                              : isFilled
                                ? 'border-bone/80 bg-bone/85'
                                : 'border-gridline bg-void'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </TacticalPanel>

          {/* Right: Active Toolbelt Grid */}
          <TacticalPanel
            label={skillsSection.toolbeltTitle}
            rightText={`${TECH_STACK_TAGS.length} ${skillsSection.toolbeltUnit}`}
            className="lg:col-span-5"
          >
            <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-ash uppercase">
              {skillsSection.headerSubtitle}
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK_TAGS.map((tool) => (
                <span
                  key={tool}
                  className="border border-gridline-strong bg-void px-3 py-1.5 font-mono text-xs text-bone transition hover:border-signal-orange hover:text-signal-orange"
                >
                  {tool}
                </span>
              ))}
            </div>
          </TacticalPanel>
        </div>
      </section>
    </div>
  );
}
