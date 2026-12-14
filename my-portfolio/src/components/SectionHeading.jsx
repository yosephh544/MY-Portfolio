export function SectionHeading({ index, label, title, description, className = '' }) {
  return (
    <div className={`grid gap-5 border-t border-line pt-5 md:grid-cols-12 md:gap-8 ${className}`}>
      <div className="flex items-start gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted md:col-span-4">
        <span className="text-accent-text">{index}</span>
        <span>{label}</span>
      </div>
      <div className="md:col-span-8">
        <h2 className="font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
          {title}
        </h2>
        {description && <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{description}</p>}
      </div>
    </div>
  );
}
