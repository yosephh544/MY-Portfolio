import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { projectsData, projectFilters } from '../data/portfolioData';
import { ProjectCover } from './ProjectCover';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.group === activeFilter);

  return (
    <section id="work" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Systems in production."
          description="Payments, public infrastructure, and operations platforms — designed, built, and shipped."
        />

        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === 'All'
                ? projectsData.length
                : projectsData.filter((project) => project.group === filter).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'border-ink bg-ink text-paper'
                    : 'border-line bg-surface text-muted hover:border-accent/50 hover:text-ink'
                }`}
              >
                {filter}
                <span className={isActive ? 'text-paper/60' : 'text-muted/70'}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
              onClick={() => setSelectedProject(project)}
              aria-label={`View case study: ${project.title}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-all hover:border-accent/50 hover:shadow-[0_24px_50px_-32px_rgba(0,0,0,0.4)]"
            >
              <ProjectCover project={project} />

              <div className="flex flex-1 flex-col p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  <span className="whitespace-nowrap">{project.category}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl leading-tight text-ink transition-colors group-hover:text-accent-text">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.tagline}</p>

                <div className="mt-4 flex flex-nowrap gap-1.5 overflow-hidden">
                  {project.technologies.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="whitespace-nowrap rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 2 && (
                    <span className="whitespace-nowrap rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted">
                      +{project.technologies.length - 2}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                  <span>Case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
