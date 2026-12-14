import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectCover } from './ProjectCover';
import { personalInfo } from '../data/portfolioData';

export function ProjectModal({ project, onClose }) {
  const [activeShot, setActiveShot] = useState(0);
  const closeRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    previousFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus?.();
    };
  }, [onClose]);

  const screenshots = project.screenshots ?? [];
  const currentShot = screenshots[activeShot];
  const mailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    `Question about ${project.title}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="absolute inset-0 bg-[#0b0a07]/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-paper sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="text-accent-text">{project.category}</span>
              <span aria-hidden="true">/</span>
              <span>{project.role}</span>
            </div>
            <h3 id="project-modal-title" className="mt-1.5 font-display text-3xl leading-tight text-ink">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/60 hover:text-accent-text"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
          {currentShot ? (
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-[#14130f]">
                <img
                  src={currentShot.src}
                  alt={`${project.title} — ${currentShot.label}`}
                  className="max-h-[45vh] w-full object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {screenshots.map((shot, index) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveShot(index)}
                    aria-pressed={activeShot === index}
                    className={`inline-flex h-10 items-center rounded-full border px-3 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                      activeShot === index
                        ? 'border-ink bg-ink text-paper'
                        : 'border-line bg-surface text-muted hover:text-ink'
                    }`}
                  >
                    {shot.label}
                  </button>
                ))}
                <a
                  href={currentShot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex h-10 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-text hover:underline"
                >
                  Full size
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              {currentShot.description && (
                <p className="text-xs leading-relaxed text-muted">{currentShot.description}</p>
              )}
            </div>
          ) : (
            <ProjectCover project={project} compact />
          )}

          <div className="space-y-2">
            <p className="text-sm leading-relaxed text-ink/90">{project.description}</p>
            <p className="text-xs leading-relaxed text-muted">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-text">
                Scope
              </span>
              {project.contribution}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">What I built</h4>
            <ul className="mt-3 space-y-2">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-surface p-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Outcome</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">{project.outcome}</p>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Stack</h4>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {project.category}
          </span>
          <a
            href={mailto}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            Discuss this system
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
