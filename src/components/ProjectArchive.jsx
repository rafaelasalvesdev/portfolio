// src/components/ProjectArchive.jsx
import { useCallback, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { GithubIcon } from './ui/BrandIcons';
import ProjectModal from './ProjectModal';

const CATEGORY_KEYS = ['all', 'frontend', 'fullstack', 'mobile', 'desktop'];

export default function ProjectArchive() {
  const { content } = useLanguage();
  const { projectsSection, projects } = content;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  // Store only the ID so switching languages translates the open modal automatically
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [failedImages, setFailedImages] = useState(() => new Set());

  const handleCloseModal = useCallback(() => {
    setActiveProjectId(null);
  }, []);

  const handleImageError = useCallback((projectId) => {
    setFailedImages((prev) => {
      if (prev.has(projectId)) return prev;
      const next = new Set(prev);
      next.add(projectId);
      return next;
    });
  }, []);

  const activeProject = useMemo(
    () => projects.find((item) => item.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );

  // Filter & sort projects without mutating the source array
  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects
      .filter((project) => {
        const matchesCategory =
          selectedCategory === 'all' || project.categoryKey === selectedCategory;

        const searchableText = [
          project.title,
          project.shortDescription,
          (project.tags ?? []).join(' '),
          project.id,
        ]
          .join(' ')
          .toLowerCase();

        const matchesQuery = !query || searchableText.includes(query);
        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'latest') {
          return b.year - a.year || Number(b.code) - Number(a.code);
        }
        return Number(b.featured) - Number(a.featured) || Number(a.code) - Number(b.code);
      });
  }, [projects, searchQuery, selectedCategory, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('featured');
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-60 px-4 pt-14 sm:scroll-mt-36 sm:px-6"
    >
      <div className="border border-signal-orange bg-chassis">
        {/* Bold Orange Top Header Bar */}
        <div className="h-2 w-full bg-signal-orange" />

        <div className="p-5 sm:p-8">
          {/* Centered Section Header */}
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-[0.22em] text-bone uppercase sm:text-4xl">
              {projectsSection.heading}
            </h2>
            <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-ash uppercase">
              {projectsSection.subheading}
            </p>
          </div>

          {/* Controls Toolbar: Unit Counter + Search + Sort */}
          <div className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-center">
            {/* Unit Counter Box */}
            <div className="flex items-center gap-3 border border-gridline-strong bg-void px-3 py-2 font-mono lg:col-span-3">
              <span className="border border-signal-orange px-2.5 py-1 text-base font-bold text-signal-orange">
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold tracking-widest text-bone">
                  {projectsSection.unitsLabel}
                </p>
                <p className="text-[9px] tracking-wider text-ash">
                  {projectsSection.unitsSublabel}
                </p>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative lg:col-span-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-2 w-2 -translate-y-1/2 bg-signal-orange"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={projectsSection.searchPlaceholder}
                aria-label={projectsSection.searchPlaceholder}
                className="w-full border border-gridline-strong bg-void py-2.5 pr-10 pl-8 font-mono text-xs text-bone placeholder:text-ash/60 focus:border-signal-orange focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={projectsSection.clearSearchLabel}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-ash hover:text-bone"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-ash"
                />
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="lg:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label={projectsSection.sortLabel}
                className="w-full cursor-pointer border border-gridline-strong bg-void px-3 py-2.5 font-mono text-xs text-bone focus:border-signal-orange focus:outline-none"
              >
                <option value="featured">{projectsSection.sortFeatured}</option>
                <option value="latest">{projectsSection.sortLatest}</option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label={projectsSection.categoriesAriaLabel}
          >
            {CATEGORY_KEYS.map((key) => {
              const isSelected = selectedCategory === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedCategory(key)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer border px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase transition ${
                    isSelected
                      ? 'border-bone bg-bone text-void'
                      : 'border-gridline-strong bg-void text-ash hover:border-signal-orange hover:text-bone'
                  }`}
                >
                  {projectsSection.categories[key]}
                </button>
              );
            })}
          </div>

          {/* Results Grid OR Signature Empty-State Wireframe */}
          {filteredProjects.length === 0 ? (
            <div className="mt-8 border border-gridline-strong bg-void px-6 py-16 text-center font-mono">
              {/* Wireframe X Box matching reference empty state */}
              <div
                aria-hidden="true"
                className="mx-auto mb-5 h-16 w-24 border border-gridline-strong"
              >
                <svg viewBox="0 0 100 64" className="h-full w-full stroke-gridline-strong">
                  <line x1="0" y1="0" x2="100" y2="64" strokeWidth="1" />
                  <line x1="100" y1="0" x2="0" y2="64" strokeWidth="1" />
                </svg>
              </div>
              <p className="text-xs font-bold tracking-[0.2em] text-bone">
                {projectsSection.emptyTitle}
              </p>
              <p className="mt-1 text-[11px] tracking-wider text-ash">
                {projectsSection.emptySubtitle}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 cursor-pointer bg-signal-orange px-4 py-2 text-xs font-bold tracking-widest text-void uppercase transition hover:bg-signal-orange-hover"
              >
                {projectsSection.resetBtn}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col border border-gridline-strong bg-void transition hover:border-signal-orange"
                >
                  {/* Top Classification Pill */}
                  <div className="flex items-center justify-between border-b border-gridline bg-panel px-3 py-2 font-mono text-[10px]">
                    <span className="bg-bone px-2 py-0.5 font-bold tracking-widest text-void">
                      {project.badge}
                    </span>
                    <span className="text-signal-orange">{project.status}</span>
                  </div>

                  {/* Preview Image Slot with Blueprint Fallback */}
                  <button
                    type="button"
                    onClick={() => setActiveProjectId(project.id)}
                    aria-label={`${projectsSection.inspectBtn}: ${project.title}`}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-gridline bg-chassis text-left"
                  >
                    {project.image && !failedImages.has(project.id) ? (
                      <img
                        src={project.image}
                        alt=""
                        loading="lazy"
                        onError={() => handleImageError(project.id)}
                        className="relative z-10 h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex flex-col justify-between p-4 font-mono"
                      >
                        <span className="text-[10px] tracking-widest text-ash">
                          • {projectsSection.unitPrefix} {project.code} // {project.year}
                        </span>
                        <span className="font-display text-lg font-bold tracking-wider text-bone/75 uppercase">
                          {project.id}
                        </span>
                      </div>
                    )}
                  </button>

                  {/* Card Body with Signature Orange Index Strip */}
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-9 shrink-0 items-center justify-center bg-signal-orange font-mono text-sm font-bold text-void">
                        {project.code}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold tracking-wide text-bone uppercase">
                          {project.title}
                        </h3>
                        <p className="font-mono text-[10px] tracking-wider text-ash uppercase">
                          {projectsSection.categories[project.categoryKey]} · {project.year}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ash">
                      {project.shortDescription}
                    </p>

                    {/* Stack Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-gridline bg-chassis px-2 py-0.5 font-mono text-[10px] text-bone/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Card Footer Actions */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gridline pt-4 font-mono text-[11px]">
                      <button
                        type="button"
                        onClick={() => setActiveProjectId(project.id)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 bg-signal-orange px-3 py-1.5 font-bold tracking-wider text-void uppercase transition hover:bg-signal-orange-hover"
                      >
                        <span>{projectsSection.inspectBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${projectsSection.liveBtn}: ${project.title}`}
                          className="border border-gridline-strong p-1.5 text-bone transition hover:border-signal-orange hover:text-signal-orange"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${projectsSection.repoBtn}: ${project.title}`}
                          className="border border-gridline-strong p-1.5 text-bone transition hover:border-signal-orange hover:text-signal-orange"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Case-Study Detail Modal */}
      <ProjectModal project={activeProject} onClose={handleCloseModal} />
    </section>
  );
}
