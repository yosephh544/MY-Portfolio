export function ProjectCover({ project, className = '', compact = false }) {
  const shot = project.screenshots?.[0];

  if (shot) {
    return (
      <div className={`relative aspect-[16/10] overflow-hidden border-b border-line bg-[#14130f] ${className}`}>
        <img
          src={shot.src}
          alt={`${project.title} — ${shot.label}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80 backdrop-blur">
          {project.screenshots.length} screen{project.screenshots.length > 1 ? 's' : ''}
        </span>
      </div>
    );
  }

  const shownModules = project.cover.modules.slice(0, 4);
  const extraModules = project.cover.modules.length - shownModules.length;

  if (compact) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-line bg-[#14130f] text-[#f3efe6] ${className}`}
      >
        <div className="absolute inset-0 cover-grid opacity-70" />
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
              {project.cover.kicker ?? 'Case study'}
            </div>
            <div className="mt-1.5 font-display text-4xl leading-none">{project.cover.big}</div>
            <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
              {project.cover.sub}
            </div>
          </div>
          <div className="flex max-w-full flex-wrap gap-1.5 sm:max-w-[50%] sm:justify-end">
            {project.cover.modules.map((module) => (
              <span
                key={module}
                className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/65"
              >
                {module}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden border-b border-line bg-[#14130f] text-[#f3efe6] ${className}`}
    >
      <div className="absolute inset-0 cover-grid opacity-70" />
      <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/25 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          <span>{project.cover.kicker ?? 'Case study'}</span>
          <span aria-hidden="true">↗</span>
        </div>
        <div>
          <div className="font-display text-4xl leading-none">{project.cover.big}</div>
          <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
            {project.cover.sub}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {shownModules.map((module) => (
            <span
              key={module}
              className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/65"
            >
              {module}
            </span>
          ))}
          {extraModules > 0 && (
            <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/65">
              +{extraModules}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
