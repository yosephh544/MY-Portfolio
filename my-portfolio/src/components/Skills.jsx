import { Cloud, CreditCard, Database, Layout, Server, Users } from 'lucide-react';
import { skillsCategories } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICONS = {
  Server,
  Layout,
  Database,
  CreditCard,
  Cloud,
  Users,
};

export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-surface/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Stack"
          title="The stack I ship with."
          description="Grouped by what I actually use in production, not what is on a resume."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillsCategories.map((category) => {
            const Icon = ICONS[category.icon] ?? Server;
            return (
              <div key={category.name} className="rounded-2xl border border-line bg-paper p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-accent-text">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink">{category.name}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
