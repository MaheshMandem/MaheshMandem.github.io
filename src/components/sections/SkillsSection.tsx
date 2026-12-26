import { useState } from 'react';
import {
  Cloud,
  Database,
  Layers,
  Layout,
  Server,
  Sparkles,
} from 'lucide-react';
import { skillCategories } from '../../data/portfolioData';
import type { SkillCategory, SkillMaturity } from '../../types/portfolio';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

const categoryIcons: Record<SkillCategory['icon'], typeof Server> = {
  server: Server,
  layout: Layout,
  sparkles: Sparkles,
  database: Database,
  cloud: Cloud,
  layers: Layers,
};

type MaturityFilter = 'All' | SkillMaturity;

export function SkillsSection() {
  const [filter, setFilter] = useState<MaturityFilter>('All');

  const filterOptions: MaturityFilter[] = [
    'All',
    'Experienced',
    'Currently Learning',
  ];

  return (
    <section
      id="skills"
      className="border-t border-slate-800/70 bg-canvas-900/35 py-16 sm:py-24"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="TECHNICAL EXPERTISE"
          title="Categorized Full-Stack & GenAI Capabilities"
          description="Organized by engineering domain with transparent distinction between core experienced stack and actively practiced GenAI/cloud technologies—no arbitrary percentage bars."
          rightSlot={
            <div
              role="group"
              aria-label="Filter skills by experience stage"
              className="inline-flex rounded-xl border border-slate-800 bg-canvas-950/90 p-1"
            >
              {filterOptions.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={`focus-ring rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? 'bg-electric-600 text-white'
                        : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.icon];
            const filteredSkills =
              filter === 'All'
                ? category.skills
                : category.skills.filter((s) => s.maturity === filter);

            return (
              <MotionReveal key={category.id} delay={idx * 0.04}>
                <article className="glass-panel glass-card-hover flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          category.accent === 'violet'
                            ? 'border-violet-500/30 bg-violet-500/10 text-violetaccent-400'
                            : 'border-blue-500/30 bg-blue-500/10 text-electric-400'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-slate-100">
                          {category.title}
                        </h3>
                        <p className="font-mono text-[11px] text-slate-500">
                          {filteredSkills.length} technologies
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {filteredSkills.length > 0 ? (
                      filteredSkills.map((skill) => {
                        const isLearning =
                          skill.maturity === 'Currently Learning';
                        return (
                          <span
                            key={skill.name}
                            title={
                              skill.note
                                ? `${skill.maturity} — ${skill.note}`
                                : skill.maturity
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                              isLearning
                                ? 'border-violet-500/30 bg-violet-500/10 text-violet-200'
                                : 'border-slate-700/80 bg-canvas-950/80 text-slate-200'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isLearning
                                  ? 'bg-violetaccent-400'
                                  : 'bg-electric-400'
                              }`}
                              aria-hidden="true"
                            />
                            {skill.name}
                          </span>
                        );
                      })
                    ) : (
                      <p className="font-mono text-xs text-slate-500">
                        No items match &ldquo;{filter}&rdquo; in this category.
                      </p>
                    )}
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center gap-4 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
                        Experienced
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-violetaccent-400" />
                        Currently Learning
                      </span>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
