import { useState } from 'react';
import { Check, Code2, Copy, FlaskConical } from 'lucide-react';
import { aiLabExperiments } from '../../data/portfolioData';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

export function AiLabSection() {
  const [activeId, setActiveId] = useState(aiLabExperiments[0].id);
  const [copied, setCopied] = useState(false);

  const activeExperiment =
    aiLabExperiments.find((exp) => exp.id === activeId) ?? aiLabExperiments[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeExperiment.codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  return (
    <section
      id="ai-lab"
      className="border-t border-slate-800/70 bg-canvas-900/35 py-16 sm:py-24"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="AI ENGINEERING LAB"
          title="Practical Generative AI Patterns in Java & Spring"
          description="Ten focused engineering experiments covering Gemini & Claude integration, RAG, embeddings, vector search, bounded agent loops, tool calling, MCP, prompt versioning, and automated evaluation."
        />

        <MotionReveal>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Experiment Selector List */}
            <div className="lg:col-span-5">
              <div
                role="tablist"
                aria-label="AI Engineering Lab Experiments"
                className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
              >
                {aiLabExperiments.map((exp) => {
                  const isActive = exp.id === activeExperiment.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveId(exp.id);
                        setCopied(false);
                      }}
                      className={`focus-ring flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                        isActive
                          ? 'border-electric-500/60 bg-electric-500/15 text-white shadow-glow-blue'
                          : 'border-slate-800/80 bg-canvas-950/70 text-slate-300 hover:border-slate-700 hover:bg-canvas-850'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-electric-400">
                          {exp.number} · {exp.focusTag}
                        </span>
                        <p className="truncate font-display text-sm font-semibold">
                          {exp.title}
                        </p>
                      </div>
                      <FlaskConical
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-electric-400' : 'text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Experiment Detail & Code Inspector */}
            <div className="lg:col-span-7">
              <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-violetaccent-400">
                      {activeExperiment.number} · {activeExperiment.focusTag}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeExperiment.stack.map((item) => (
                        <TechBadge key={item} tone="blue">
                          {item}
                        </TechBadge>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {activeExperiment.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    {activeExperiment.explanation}
                  </p>

                  <div className="mt-5 rounded-xl border border-slate-800 bg-canvas-950/80 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Implementation Design Note
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {activeExperiment.implementationNote}
                    </p>
                  </div>

                  {/* Code Snippet Viewer */}
                  <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-canvas-950">
                    <div className="flex items-center justify-between border-b border-slate-800/90 bg-canvas-900/90 px-4 py-2.5">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                        <Code2 className="h-3.5 w-3.5 text-electric-400" aria-hidden="true" />
                        {activeExperiment.codeLanguage.toUpperCase()} Pattern Snippet
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="focus-ring inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-canvas-850 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-blue-100">
                      <code>{activeExperiment.codeSnippet}</code>
                    </pre>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                  <span className="font-mono">
                    {activeExperiment.repoUrl
                      ? 'Implementation linked'
                      : 'Reference code pattern — attach public GitHub lab repo in portfolioData.ts'}
                  </span>
                  {activeExperiment.repoUrl ? (
                    <a
                      href={activeExperiment.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring font-mono text-electric-400 hover:underline"
                    >
                      Open Implementation →
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
