import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profileConfig } from '../../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-canvas-950/90 pb-20 pt-10 sm:pb-12">
      <div className="section-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-semibold text-slate-100">
            {profileConfig.fullName}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">
            {profileConfig.designation} · React, TypeScript &amp; Tailwind CSS
          </p>
          <p className="mt-2 text-xs text-slate-500">
            © {year} {profileConfig.displayName}. Built with verifiable engineering focus.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profileConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-canvas-850 text-slate-400 transition-colors hover:border-electric-400/50 hover:text-slate-100"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profileConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-canvas-850 text-slate-400 transition-colors hover:border-electric-400/50 hover:text-slate-100"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profileConfig.email}`}
            aria-label="Send email"
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-canvas-850 text-slate-400 transition-colors hover:border-electric-400/50 hover:text-slate-100"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#hero"
            className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-canvas-850 px-3 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
