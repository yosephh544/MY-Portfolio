import { educationData, experienceTimeline } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          label="Experience"
          title="Where I've done it."
          description="Roles, systems, and the teams I led along the way."
        />

        <div className="mt-10">
          {experienceTimeline.map((item) => (
            <article
              key={`${item.organization}-${item.period}`}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:col-span-3">
                {item.period}
              </div>

              <div className="md:col-span-9">
                <h3 className="font-display text-2xl leading-tight text-ink">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-accent-text">
                  {item.organization}
                  <span className="font-normal text-muted"> · {item.scope}</span>
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{item.description}</p>

                <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <div className="flex flex-col justify-between gap-2 border-t border-line py-6 sm:flex-row sm:items-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Education</span>
            <p className="text-sm text-ink">
              {educationData[0].degree} — {educationData[0].institution}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
