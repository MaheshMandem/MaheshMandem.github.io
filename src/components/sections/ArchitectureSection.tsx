import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { architectureBlueprints } from '../../data/portfolioData';
import { ArchitectureSvg } from '../ui/ArchitectureSvg';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function ArchitectureSection() {
  const [selectedId, setSelectedId] = useState(architectureBlueprints[0].id);

  const active =
    architectureBlueprints.find((item) => item.id === selectedId) ??
    architectureBlueprints[0];

  return (
    <section
      id="architecture"
      className="border-t border-slate-800/70 py-16 sm:py-24"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="ARCHITECTURE & ENGINEERING"
          title="System Topologies & Production Design Decisions"
          description="Interactive architectural blueprints illustrating how frontend clients, Spring Boot microservices, RAG vector pipelines, LLM gateways, bounded AI agents, and Docker/AWS infrastructure work together."
        />

        <MotionReveal>
          {/* Diagram Selector Tabs */}
          <div
            role="tablist"
            aria-label="System Architecture Diagrams"
            className="mb-6 flex flex-wrap gap-2"
          >
            {architectureBlueprints.map((spec) => {
              const isSelected = spec.id === active.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(spec.id)}
                  className={`focus-ring rounded-xl border px-3.5 py-2 font-mono text-xs transition-all ${
                    isSelected
                      ? 'border-electric-400/70 bg-electric-500/15 text-blue-200 shadow-glow-blue'
                      : 'border-slate-800 bg-canvas-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {spec.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ArchitectureSvg diagramId={active.id} />
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {active.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {active.summary}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-electric-400">
                    Key Architectural Patterns
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                    {active.keyPatterns.map((pattern) => (
                      <li key={pattern} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-electric-400"
                          aria-hidden="true"
                        />
                        <span>{pattern}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Reliability &amp; Security Focus
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {active.resilienceFocus}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
