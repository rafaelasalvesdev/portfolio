// src/components/ProjectModal.jsx
import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { GithubIcon } from './ui/BrandIcons';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }) {
  const { content } = useLanguage();
  const { modal } = content.projectsSection;
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const isOpen = Boolean(project);

  // Handle Escape key, focus trapping/restoration, and body scroll lock while open
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !dialogRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Prevent backdrop click handler from firing when clicking inside the modal card */}
      <div
        ref={dialogRef}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-signal-orange bg-chassis"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-signal-orange/50 bg-void px-5 py-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="bg-signal-orange px-2 py-0.5 font-bold text-void">{project.id}</span>
            <span className="tracking-widest text-ash uppercase">
              {modal.eyebrow} // {project.year}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={modal.closeLabel}
            className="cursor-pointer border border-gridline-strong p-1 text-ash transition hover:border-signal-orange hover:text-signal-orange"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-6 p-6">
          <div>
            <span className="font-mono text-[10px] font-bold tracking-widest text-telemetry uppercase">
              STATUS: {project.status}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-wider text-bone uppercase sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          {/* Optional Preview Screenshot */}
          {project.image && (
            <div className="overflow-hidden border border-gridline-strong bg-void">
              <img
                src={project.image}
                alt={project.title}
                onError={(e) => {
                  e.currentTarget.parentElement.style.display = 'none';
                }}
                className="max-h-72 w-full object-cover object-top"
              />
            </div>
          )}

          {/* Overview */}
          <div>
            <h4 className="font-mono text-xs font-bold tracking-widest text-signal-orange uppercase">
              {modal.overviewHeading}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-bone/90 sm:text-base">
              {project.longDescription}
            </p>
          </div>

          {/* Challenge & Solution Split */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="border border-gridline bg-void p-4">
              <h4 className="font-mono text-xs font-bold tracking-widest text-signal-orange uppercase">
                {modal.challengeHeading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ash">{project.challenge}</p>
            </div>

            <div className="border border-gridline bg-void p-4">
              <h4 className="font-mono text-xs font-bold tracking-widest text-telemetry uppercase">
                {modal.solutionHeading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ash">{project.solution}</p>
            </div>
          </div>

          {/* Stack Tags */}
          <div>
            <h4 className="mb-2 font-mono text-xs font-bold tracking-widest text-ash uppercase">
              {modal.stackHeading}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-gridline-strong bg-void px-2.5 py-1 font-mono text-xs text-bone"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-3 border-t border-gridline pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-signal-orange px-4 py-2 font-mono text-xs font-bold tracking-wider text-void uppercase transition hover:bg-signal-orange-hover"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{modal.liveDeployment}</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-bone bg-void px-4 py-2 font-mono text-xs font-bold tracking-wider text-bone uppercase transition hover:bg-bone hover:text-void"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>{modal.sourceCode}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
