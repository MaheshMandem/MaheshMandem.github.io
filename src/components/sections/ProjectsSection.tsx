import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Layers,
  Wrench,
  X,
} from 'lucide-react';
import { projectCaseStudies } from '../../data/portfolioData';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { ArchitectureSvg } from '../ui/ArchitectureSvg';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [statusFilter, setStatusFilter] = useState<
    'All' | 'Production Project' | 'Reference Architecture'
  >('All');

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const visibleProjects =
    statusFilter === 'All'
      ? projectCaseStudies
      : projectCaseStudies.filter((p) => p.status === statusFilter);

  return (
    <section id="projects" className="border-t border-slate-800/70 py-16 sm:py-24">
      <div className="section-container">
        <SectionHeader
          eyebrow="FEATURED PROJECTS & CASE STUDIES"
          title="Enterprise GenAI & Full-Stack Engineering Case Studies"
          description="Detailed system breakdowns covering business problem, Spring Boot + LLM architecture, technical challenges, and stack decisions. Reference architecture blueprints are explicitly labeled until linked to live repositories."
          rightSlot={
            <div
              role="group"
              aria-label="Filter projects by status"
              className="inline-flex rounded-xl border border-slate-800 bg-canvas-950/90 p-1"
            >
              {(['All', 'Production Project', 'Reference Architecture'] as const).map(
                (opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStatusFilter(opt)}
                    className={`focus-ring rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                      statusFilter === opt
                        ? 'bg-electric-600 text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {opt === 'Reference Architecture' ? 'Blueprints' : opt}
                  </button>
                )
              )}
            </div>
          }
        />

        {visibleProjects.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center">
            <p className="font-mono text-sm text-slate-300">
              No projects marked as &ldquo;{statusFilter}&rdquo; yet. Add verified
              production repositories in{' '}
              <code className="text-electric-400">src/data/portfolioData.ts</code>{' '}
              or switch to &ldquo;All&rdquo; to inspect the 4 Reference Architecture
              case studies.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {visibleProjects.map((project, idx) => (
              <MotionReveal key={project.id} delay={idx * 0.04}>
                <article className="glass-panel glass-card-hover overflow-hidden rounded-2xl p-6 sm:p-8">
                  <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left Content Column */}
                    <div className="flex flex-col lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-electric-400">
                          {project.code}
                        </span>
                        <TechBadge
                          tone={
                            project.status === 'Production Project'
                              ? 'emerald'
                              : 'violet'
                          }
                        >
                          {project.status}
                        </TechBadge>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-blue-200/90 sm:text-base">
                        {project.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      {/* Problem & Solution Two-Column Summary */}
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-800/90 bg-canvas-950/75 p-4">
                          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                            Business Problem
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {project.businessProblem}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-800/90 bg-canvas-950/75 p-4">
                          <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                            Engineering Solution
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-5">
                        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                          Technologies Used
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <TechBadge key={tech} tone="neutral">
                              {tech}
                            </TechBadge>
                          ))}
                        </div>
                      </div>

                      {/* Action Footer */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="focus-ring inline-flex items-center gap-1.5 rounded-xl bg-electric-600/90 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-electric-500"
                        >
                          Inspect Full Case Study
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-canvas-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-electric-400/50"
                          >
                            <FolderGit2 className="h-3.5 w-3.5 text-electric-400" />
                            GitHub Repo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-canvas-950/70 px-3 py-2 font-mono text-[11px] text-slate-500">
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Repo link slot (configure in data)
                          </span>
                        )}

                        {project.liveDemoUrl ? (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-canvas-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violetaccent-400/50"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-violetaccent-400" />
                            Live Demo
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {/* Right Diagram + Key Challenges Column */}
                    <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                      <ArchitectureSvg diagramId={project.diagramId} />

                      <div className="rounded-xl border border-slate-800/90 bg-canvas-950/80 p-4">
                        <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                          <AlertTriangle
                            className="h-3.5 w-3.5 text-violetaccent-400"
                            aria-hidden="true"
                          />
                          Key Engineering Challenges
                        </h4>
                        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-400">
                          {project.challenges.slice(0, 2).map((challenge) => (
                            <li key={challenge} className="flex gap-2">
                              <span className="text-electric-400">•</span>
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}
      </div>

      {/* Deep-Dive Case Study Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas-950/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-electric-400">
                    {selectedProject.code}
                  </span>
                  <TechBadge
                    tone={
                      selectedProject.status === 'Production Project'
                        ? 'emerald'
                        : 'violet'
                    }
                  >
                    {selectedProject.status}
                  </TechBadge>
                </div>
                <h3
                  id="case-study-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {selectedProject.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study details"
                className="focus-ring inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-canvas-900 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ArchitectureSvg diagramId={selectedProject.diagramId} />

              <div className="rounded-xl border border-slate-800 bg-canvas-950/80 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  End-to-End Architecture Pipeline
                </h4>
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-200">
                  {selectedProject.architecture}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-canvas-950/75 p-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                    Business Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedProject.businessProblem}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-canvas-950/75 p-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Proposed / Implemented Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-canvas-950/75 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    Engineering Contributions
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                    {selectedProject.contributions.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-electric-400">→</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-canvas-950/75 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violetaccent-400">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    Key Engineering Challenges
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                    {selectedProject.challenges.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-violetaccent-400">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  Full Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <TechBadge key={tech} tone="blue">
                      {tech}
                    </TechBadge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
