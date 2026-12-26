import { useEffect, useState } from 'react';
import { Download, Menu, Terminal, X } from 'lucide-react';
import { profileConfig } from '../../data/portfolioData';
import { triggerResumeDownload } from '../../utils/resumePdf';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai-lab', label: 'AI Lab' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...navLinks.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-canvas-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-canvas-950/40 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="section-container flex h-16 items-center justify-between gap-4"
      >
        {/* Brand */}
        <a
          href="#hero"
          className="focus-ring group flex items-center gap-2.5 rounded-lg py-1 pr-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-electric-500/35 bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-electric-400 transition-colors group-hover:border-electric-400/70">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-slate-100">
              {profileConfig.displayName}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              Java · GenAI
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`focus-ring relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-electric-500/15 text-blue-300'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-electric-400 to-violetaccent-400"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={triggerResumeDownload}
            className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-canvas-850/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-electric-400/50 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-electric-400" aria-hidden="true" />
            Resume
          </button>
          <a
            href="#contact"
            className="focus-ring inline-flex items-center rounded-lg bg-gradient-to-r from-electric-600 to-violetaccent-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
          >
            Hire / Connect
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-canvas-850 text-slate-200 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-800/80 bg-canvas-900/98 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={handleNavClick}
                    className={`focus-ring block rounded-lg border px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'border-electric-500/40 bg-electric-500/15 text-blue-300'
                        : 'border-slate-800/80 bg-canvas-850/60 text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex gap-2 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={() => {
                triggerResumeDownload();
                setMobileOpen(false);
              }}
              className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-canvas-850 px-3 py-2.5 text-sm font-medium text-slate-200"
            >
              <Download className="h-4 w-4 text-electric-400" aria-hidden="true" />
              Download Resume
            </button>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="focus-ring inline-flex flex-1 items-center justify-center rounded-lg bg-gradient-to-r from-electric-600 to-violetaccent-600 px-3 py-2.5 text-sm font-semibold text-white"
            >
              Contact Me
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
