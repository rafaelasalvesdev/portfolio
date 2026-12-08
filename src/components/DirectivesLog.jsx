// src/components/DirectivesLog.jsx
import { Box } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import TacticalPanel from './ui/TacticalPanel';

export default function DirectivesLog() {
  const { content } = useLanguage();
  const { experienceSection } = content;
  const totalCount = experienceSection.workItems.length + experienceSection.educationItems.length;

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-60 px-4 pt-14 sm:scroll-mt-36 sm:px-6"
    >
      {/* Section Heading */}
      <div className="mb-5 flex items-center gap-3">
        <Box className="h-8 w-8 text-bone" strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h2 className="font-display text-2xl font-bold tracking-wider text-bone uppercase sm:text-3xl">
            {experienceSection.title}
          </h2>
          <p className="font-mono text-[11px] tracking-[0.2em] text-ash uppercase">
            {experienceSection.subtitle}
          </p>
        </div>
      </div>

      <TacticalPanel label={experienceSection.panelTag} rightText={experienceSection.panelHint}>
        {/* WORK EXPERIENCE GROUP */}
        <div>
          <p className="mb-5 font-mono text-xs font-bold tracking-[0.2em] text-signal-orange uppercase">
            {experienceSection.workGroupLabel}
          </p>

          <div className="space-y-8">
            {experienceSection.workItems.map((item) => (
              <article key={item.id}>
                {/* Header Row: Index + Role + Dotted Leader + Status Tag */}
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-gridline-strong pb-2 font-mono">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-xs font-bold text-telemetry">▸ {item.index}</span>
                    <h3 className="font-display text-lg font-bold tracking-wide text-bone uppercase sm:text-xl">
                      {item.role}
                    </h3>
                    <span className="text-xs text-signal-orange">// {item.organization}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="text-ash">{item.period}</span>
                    <span className="border border-gridline-strong bg-void px-2 py-0.5 text-[10px] tracking-widest text-bone">
                      [ {item.statusTag} ]
                    </span>
                  </div>
                </div>

                {/* Indented Content Block */}
                <div className="mt-3 border-l-2 border-signal-orange/60 pl-4 sm:ml-4">
                  <p className="text-sm font-medium text-bone/90">{item.summary}</p>

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ash">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-signal-orange"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-gridline bg-void px-2 py-0.5 font-mono text-[10px] text-bone/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* EDUCATION & CERTIFICATIONS GROUP */}
        <div className="mt-10 border-t border-gridline pt-8">
          <p className="mb-5 font-mono text-xs font-bold tracking-[0.2em] text-signal-orange uppercase">
            {experienceSection.eduGroupLabel}
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {experienceSection.educationItems.map((edu) => (
              <article key={edu.id} className="border border-gridline bg-void p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="font-bold text-telemetry">▸ {edu.index}</span>
                  <span className="text-ash">{edu.period}</span>
                  <span className="text-signal-orange">[ {edu.statusTag} ]</span>
                </div>
                <h3 className="mt-2 font-display text-base font-bold tracking-wide text-bone uppercase">
                  {edu.role}
                </h3>
                <p className="font-mono text-xs text-signal-orange">{edu.organization}</p>
                <p className="mt-2 text-sm leading-relaxed text-ash">{edu.summary}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Compliance Footer Bar */}
        <div className="mt-8 border-t border-gridline pt-3 font-mono text-[10px] tracking-[0.2em] text-ash uppercase">
          {experienceSection.footerPrefix}: {totalCount} / {totalCount}
        </div>
      </TacticalPanel>
    </section>
  );
}
