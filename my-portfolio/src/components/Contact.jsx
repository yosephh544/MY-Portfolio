import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Contact({ onOpenCv }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      // Clipboard access can be blocked; still give visual feedback.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          label="Contact"
          title="Have a system to build?"
          description="I'm open to senior full-stack, technical lead, and platform engineering roles."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-display text-4xl leading-tight text-ink sm:text-5xl">
              Let's talk about the system you need.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                Email me
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-text"
              >
                {copied ? <Check className="h-4 w-4 text-ok" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
            <p className="mt-4 font-mono text-xs text-muted" aria-live="polite">
              {copied ? 'Email copied to clipboard.' : personalInfo.email}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-line">
              <a
                href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                className="group flex items-center justify-between gap-4 border-b border-line py-4"
              >
                <span className="flex items-center gap-2.5 text-sm text-muted">
                  <Phone className="h-4 w-4 text-accent-text" />
                  Phone
                </span>
                <span className="flex items-center gap-2 text-sm text-ink">
                  {personalInfo.phone}
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>

              <div className="flex items-center justify-between gap-4 border-b border-line py-4">
                <span className="flex items-center gap-2.5 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-accent-text" />
                  Location
                </span>
                <span className="text-sm text-ink">{personalInfo.location}</span>
              </div>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-line py-4"
              >
                <span className="flex items-center gap-2.5 text-sm text-muted">
                  <Github className="h-4 w-4 text-accent-text" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-line py-4"
              >
                <span className="flex items-center gap-2.5 text-sm text-muted">
                  <Linkedin className="h-4 w-4 text-accent-text" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="group flex w-full items-center justify-between gap-4 border-b border-line py-4 text-left"
              >
                <span className="flex items-center gap-2.5 text-sm text-muted">
                  <FileText className="h-4 w-4 text-accent-text" />
                  CV / Résumé
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
