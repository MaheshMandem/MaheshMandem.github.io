import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  Github,
  Layers,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { heroTechNodes, profileConfig } from '../../data/portfolioData';
import { triggerResumeDownload } from '../../utils/resumePdf';

const stackLayers = [
  {
    layer: '01 · CLIENT LAYER',
    title: 'Angular / React + TypeScript',
    detail: 'Responsive enterprise UI, SSE token streaming & strict DTO contracts',
    icon: Layers,
    accent: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  },
  {
    layer: '02 · JAVA CORE API',
    title: 'Java · Spring Boot · Spring Security',
    detail: 'Stateless JWT RBAC, REST endpoints, JPA persistence & rate limiting',
    icon: Cpu,
    accent: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  },
  {
    layer: '03 · GENAI & VECTOR LAYER',
    title: 'Spring AI · LangChain4j · Gemini & Claude',
    detail: 'Grounded RAG retrieval (pgvector/Chroma), tool calling & MCP workflows',
    icon: Sparkles,
    accent: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  },
  {
    layer: '04 · DATA & INFRA',
    title: 'PostgreSQL · Redis · Docker · AWS',
    detail: 'ACID transactions, semantic vector search, caching & CI/CD containers',
    icon: Database,
    accent: 'border-slate-600/60 bg-slate-800/70 text-slate-300',
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTechIndex, setActiveTechIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveTechIndex((prev) => (prev + 1) % heroTechNodes.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-hero-radial pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid bg-grid-36 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Identity & Positioning */}
        <motion.div
          className="lg:col-span-7"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              {profileConfig.designation}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-canvas-850/90 px-3 py-1 font-mono text-xs text-slate-400">
              <MapPin className="h-3 w-3 text-violetaccent-400" aria-hidden="true" />
              {profileConfig.location}
            </span>
          </div>

          <p className="mb-2 font-mono text-sm text-slate-400">
            Hi, I&apos;m{' '}
            <span className="font-semibold text-slate-100">
              {profileConfig.fullName}
            </span>
          </p>

          <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Building Intelligent Applications with{' '}
            <span className="gradient-text">Java, Generative AI</span> &amp; Modern
            Web Technologies.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profileConfig.heroDescription}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-600 to-violetaccent-600 px-6 py-3 text-sm font-semibold text-white shadow-glow-blue transition-transform hover:-translate-y-0.5"
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={triggerResumeDownload}
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-canvas-850/90 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-electric-400/60 hover:bg-canvas-800"
            >
              <Download className="h-4 w-4 text-electric-400" aria-hidden="true" />
              Download Resume
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-canvas-850/90 text-slate-300 transition-colors hover:border-electric-400/50 hover:text-white"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={profileConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-canvas-850/90 text-slate-300 transition-colors hover:border-electric-400/50 hover:text-white"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Subtle Animated Technology Strip */}
          <div className="mt-9">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Core Engineering Ecosystem
            </p>
            <div className="flex flex-wrap gap-2">
              {heroTechNodes.map((tech, index) => {
                const isHighlighted = !prefersReducedMotion && index === activeTechIndex;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setActiveTechIndex(index)}
                    className={`focus-ring rounded-lg border px-3 py-1.5 font-mono text-xs transition-all duration-300 ${
                      isHighlighted
                        ? tech.color === 'violet'
                          ? 'border-violetaccent-400/70 bg-violetaccent-500/20 text-violet-100 shadow-glow-violet'
                          : 'border-electric-400/70 bg-electric-500/20 text-blue-100 shadow-glow-blue'
                        : 'border-slate-800/90 bg-canvas-850/70 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {tech.name}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-xs text-slate-400">
              <span className="text-electric-400">
                {heroTechNodes[activeTechIndex].name}:
              </span>{' '}
              {heroTechNodes[activeTechIndex].role}
            </p>
          </div>
        </motion.div>

        {/* Right Column — Technical Architecture Blueprint Card */}
        <motion.div
          className="lg:col-span-5"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-panel relative rounded-2xl p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-electric-400" />
                <span className="ml-2 font-mono text-xs text-slate-300">
                  enterprise-genai-stack.arch
                </span>
              </div>
              <span className="rounded bg-electric-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-electric-400">
                FULL-STACK BLUEPRINT
              </span>
            </div>

            <div className="space-y-3">
              {stackLayers.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.layer}
                    className="rounded-xl border border-slate-800/90 bg-canvas-900/90 p-3.5 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${item.accent}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                          {item.layer}
                        </p>
                        <h2 className="mt-0.5 font-display text-sm font-semibold text-slate-100">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-800/80 bg-canvas-950/80 px-3.5 py-2.5 font-mono text-[11px] text-slate-400">
              <span>Status: {profileConfig.availabilityBadge}</span>
              <a
                href="#architecture"
                className="focus-ring text-electric-400 hover:text-blue-300"
              >
                View diagrams →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
