// src/components/GuidebookTabs.jsx
import { useEffect, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';

export default function GuidebookTabs() {
  const { content } = useLanguage();
  const { guidebook } = content;
  const [activeId, setActiveId] = useState('profile');

  /**
   * Scrollspy: watches each section element and highlights the tab currently
   * visible in the upper-middle viewport.
   */
  useEffect(() => {
    const sectionIds = guidebook.tabs.map((tab) => tab.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [guidebook.tabs]);

  return (
    <div className="sticky top-[49px] z-30 border-y border-gridline-strong bg-void/95 py-3 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Orange Guidebook Title Strip */}
        <div className="mb-2.5 flex justify-center">
          <div className="w-full max-w-xl bg-signal-orange px-4 py-1 text-center font-mono text-xs font-bold tracking-[0.28em] text-void uppercase">
            {guidebook.bannerTitle}
          </div>
        </div>

        {/* Chunky Tactical Tab Buttons */}
        <nav
          aria-label={guidebook.navAriaLabel}
          className="grid grid-cols-2 gap-1.5 sm:grid-cols-5"
        >
          {guidebook.tabs.map((tab) => {
            const isActive = activeId === tab.id;
            return (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`block py-2 text-center font-mono text-xs font-bold tracking-[0.18em] uppercase transition ${
                  isActive
                    ? 'border-2 border-bone bg-bone text-void shadow-[0_0_0_2px_#080707_inset]'
                    : 'border border-signal-orange bg-signal-orange text-void hover:bg-signal-orange-hover'
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
