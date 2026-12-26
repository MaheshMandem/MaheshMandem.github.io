import { Briefcase, Calendar, Info, MapPin } from 'lucide-react';
import { experienceTimeline } from '../../data/portfolioData';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-slate-800/70 bg-canvas-900/35 py-16 sm:py-24"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="PROFESSIONAL EXPERIENCE"
          title="Engineering Timeline & Delivery Scope"
          description="Structured career timeline displaying role, technologies, responsibilities, and verified contributions—without fabricated metrics or unverified employer claims."
        />

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-slate-800 md:before:block">
          {experienceTimeline.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.05}>
              <article className="relative md:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border border-electric-400/60 bg-canvas-950 md:flex"
                >
                  <span className="h-2 w-2 rounded-full bg-electric-400" />
                </span>

                <div className="glass-panel rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-electric-400">
                          <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.company}
                        </span>
                        {item.isPlaceholder ? (
                          <TechBadge tone="amber">
                            Template Placeholder — Add Real History
                          </TechBadge>
                        ) : null}
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.jobTitle}
                      </h3>
                    </div>

                    <div className="flex flex-col gap-1 text-left font-mono text-xs text-slate-400 sm:text-right">
                      <span className="inline-flex items-center gap-1.5 sm:justify-end">
                        <Calendar className="h-3.5 w-3.5 text-violetaccent-400" aria-hidden="true" />
                        {item.dates}
                      </span>
                      <span className="inline-flex items-center gap-1.5 sm:justify-end">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Core Responsibilities
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                        {item.responsibilities.map((resp) => (
                          <li key={resp} className="flex gap-2">
                            <span className="text-electric-400">•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Key Contributions
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300">
                        {item.contributions.map((contrib) => (
                          <li key={contrib} className="flex gap-2">
                            <span className="text-violetaccent-400">→</span>
                            <span>{contrib}</span>
                          </li>
                        ))}
                      </ul>

                      {item.verifiedAchievements.length > 0 ? (
                        <div className="mt-5">
                          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                            Verified Measurable Achievements
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-sm text-emerald-100">
                            {item.verifiedAchievements.map((ach) => (
                              <li key={ach} className="flex gap-2">
                                <span className="text-emerald-400">✓</span>
                                <span>{ach}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-slate-800 bg-canvas-950/75 p-3 text-xs text-slate-400">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                          <span>
                            Measurable achievements are omitted until verified metrics from your resume are supplied in{' '}
                            <code className="text-slate-300">portfolioData.ts</code>.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
                    {item.technologies.map((tech) => (
                      <TechBadge key={tech} tone="neutral">
                        {tech}
                      </TechBadge>
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
