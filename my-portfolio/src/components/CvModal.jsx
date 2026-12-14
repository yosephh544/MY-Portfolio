import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Download, ExternalLink, Mail, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export function CvModal({ isOpen, onClose }) {
  const closeRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
        aria-labelledby="cv-modal-title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-line bg-paper sm:rounded-3xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Curriculum vitae</p>
            <h3 id="cv-modal-title" className="mt-1 font-display text-2xl leading-none text-ink">
              {personalInfo.name}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumePath}
              download
              className="hidden h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-text sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              PDF
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent/60 hover:text-accent-text"
              aria-label="Close CV"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto bg-surface px-4 py-5 sm:px-6">
          <img
            src={personalInfo.cvImage}
            alt={`${personalInfo.name} curriculum vitae`}
            className="mx-auto w-full max-w-2xl rounded-xl border border-line bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
          <a
            href={personalInfo.cvImage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open image
          </a>
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumePath}
              download
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-4 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:hidden"
            >
              <Download className="h-3.5 w-3.5" />
              PDF
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-text"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
