import { CheckCircle2, Info } from 'lucide-react';
import { aboutContent, profileConfig } from '../../data/portfolioData';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-slate-800/70 py-16 sm:py-24">
      <div className="section-container">
        <SectionHeader
          eyebrow={aboutContent.eyebrow}
          title={aboutContent.title}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {aboutContent.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {profileConfig.isPersonalInfoPlaceholder ? (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-xs leading-relaxed text-amber-200/90">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <p>{aboutContent.profilePlaceholderNote}</p>
                </div>
              ) : null}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-5">
            <div className="glass-panel h-full rounded-2xl p-6 sm:p-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violetaccent-400">
                Core Engineering Capabilities
              </h3>
              <ul className="mt-4 grid gap-2.5">
                {aboutContent.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-electric-400"
                      aria-hidden="true"
                    />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
