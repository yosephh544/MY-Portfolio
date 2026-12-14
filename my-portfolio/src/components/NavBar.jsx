import { useEffect, useState } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { personalInfo } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const SECTION_IDS = ['home', 'work', 'about', 'skills', 'experience', 'contact'];

export function Navbar({ onOpenCv }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || isOpen
          ? 'border-b border-line bg-paper/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 md:h-20 lg:px-8">
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, '#home')}
          className="group flex items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink font-display text-lg leading-none text-paper">
            YH
            <span className="ml-0.5 h-1 w-1 self-start rounded-full bg-accent" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-ink">{personalInfo.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Full-stack engineer
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-text"
          >
            <FileText className="h-3.5 w-3.5" />
            CV
          </button>
          <a
            href="#contact"
            onClick={(event) => handleNavClick(event, '#contact')}
            className="hidden h-11 items-center gap-2 rounded-full bg-accent px-4 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90 md:inline-flex"
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-5 py-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="flex items-center justify-between border-b border-line/70 py-3 font-display text-2xl text-ink last:border-0"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>
            ))}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenCv();
                }}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface text-xs font-medium text-ink"
              >
                <FileText className="h-3.5 w-3.5" />
                CV
              </button>
              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, '#contact')}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-accent text-xs font-semibold text-accent-ink"
              >
                Contact
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
