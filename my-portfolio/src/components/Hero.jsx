import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { personalInfo, techBadges } from '../data/portfolioData';

export function Hero({ onOpenCv }) {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 paper-texture opacity-[0.55]" />
      <div className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ok" />
            </span>
            {personalInfo.status}
          </span>
          <span>{personalInfo.location}</span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(3.4rem,10vw,8rem)] leading-[0.88] tracking-[-0.02em] text-ink">
              Yoseph
              <br />
              <span className="italic text-accent">Hailemariam</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Full-stack engineer and team lead. I build enterprise systems — payments, public
              infrastructure, and operations software — from schema to production.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
              >
                Selected work
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-text"
              >
                <FileText className="h-4 w-4" />
                CV / Résumé
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                {personalInfo.email}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <aside className="self-start rounded-2xl border border-line bg-surface p-6 lg:col-span-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>Now building</span>
              <span className="inline-flex items-center gap-1.5 text-ok">
                <span className="h-1.5 w-1.5 rounded-full bg-ok" />
                Active
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl leading-none text-ink">SkyPay</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A multi-provider payment platform for Ethiopian merchants.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['.NET 9', 'Angular 20', 'PostgreSQL'].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Also shipping</p>
              <ul className="mt-2 space-y-1.5 text-sm text-ink">
                {['DAF Support', 'PME Suite', 'Restaurant OS'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <div className="relative mt-14 border-y border-line py-3 sm:mt-20" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((group) => (
            <div key={group} className="flex gap-10 pr-10">
              {techBadges.map((tech) => (
                <span
                  key={`${group}-${tech}`}
                  className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
                >
                  {tech}
                  <span className="ml-10 text-accent">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
