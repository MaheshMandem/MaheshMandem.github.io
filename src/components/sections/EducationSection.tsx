import { Award, GraduationCap } from 'lucide-react';
import {
  certificationsAndLearning,
  educationList,
} from '../../data/portfolioData';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-slate-800/70 py-16 sm:py-24"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="EDUCATION & CERTIFICATIONS"
          title="Academic Foundation & Continuous Engineering Learning"
          description="Verified academic credentials, technical training slots, and ongoing Generative AI & cloud learning tracks."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education Column */}
          <MotionReveal className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-electric-400">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Academic Qualifications
                </h3>
              </div>

              <div className="mt-6 space-y-5">
                {educationList.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-xl border border-slate-800/90 bg-canvas-950/75 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-electric-400">
                        {edu.period}
                      </span>
                      {edu.isPlaceholder ? (
                        <TechBadge tone="amber">Placeholder</TechBadge>
                      ) : null}
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-slate-100">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                      {edu.details}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Certifications & Learning Column */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="glass-panel flex h-full flex-col rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violetaccent-400">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Certifications, Training &amp; AI Learning
                </h3>
              </div>

              <div className="mt-6 grid gap-4">
                {certificationsAndLearning.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-800/90 bg-canvas-950/75 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <TechBadge
                        tone={
                          item.category === 'AI & Cloud Learning'
                            ? 'violet'
                            : 'blue'
                        }
                      >
                        {item.category}
                      </TechBadge>
                      {item.isPlaceholder ? (
                        <TechBadge tone="amber">Placeholder</TechBadge>
                      ) : (
                        <TechBadge tone="emerald">Active</TechBadge>
                      )}
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-semibold text-slate-100">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-slate-300">
                      {item.issuer}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-slate-400">
                      {item.status}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
