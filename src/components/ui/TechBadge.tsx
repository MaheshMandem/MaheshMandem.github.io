import type { ReactNode } from 'react';

type BadgeTone = 'blue' | 'violet' | 'neutral' | 'amber' | 'emerald';

interface TechBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  blue: 'border-blue-500/25 bg-blue-500/10 text-blue-200',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-200',
  neutral: 'border-slate-700/80 bg-slate-800/70 text-slate-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
};

export function TechBadge({
  children,
  tone = 'neutral',
  className = '',
}: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
