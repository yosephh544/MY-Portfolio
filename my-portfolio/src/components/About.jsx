import { SectionHeading } from './SectionHeading';
import { personalInfo, educationData, languagesData } from '../data/portfolioData';

const FACTS = [
  { label: 'Based', value: personalInfo.location },
  { label: 'Focus', value: 'Payments · Public sector · Enterprise' },
  { label: 'Education', value: `${educationData[0].degree}, ${educationData[0].institution}` },
  { label: 'Languages', value: languagesData.map((lang) => lang.language).join(', ') },
  { label: 'Now', value: 'SkyPay payment core · DPMS delivery' },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading index="02" label="About" title="Engineer first." />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-display text-3xl leading-snug text-ink sm:text-4xl">
              Most of my work lives in systems people depend on — billing, transport, inventory,
              payments.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              I'm a full-stack engineer and team lead based in Addis Ababa. I work across .NET,
              Angular, React, and relational databases — and I stay through deployment, support, and
              the hard edge cases.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              I care about the unglamorous parts: schemas, permissions, settlement, offline sync.
              That's what makes software trustworthy.
            </p>
          </div>

          <dl className="lg:col-span-5">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start justify-between gap-6 border-b border-line py-3 first:border-t"
              >
                <dt className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {fact.label}
                </dt>
                <dd className="text-right text-sm leading-relaxed text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
