import { MotionConfig } from 'framer-motion';
import { PortfolioAssistant } from './components/assistant/PortfolioAssistant';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { AiLabSection } from './components/sections/AiLabSection';
import { ArchitectureSection } from './components/sections/ArchitectureSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { GithubSection } from './components/sections/GithubSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas-950 text-slate-100">
        <a
          href="#main-content"
          className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-electric-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AiLabSection />
          <ArchitectureSection />
          <ExperienceSection />
          <EducationSection />
          <GithubSection />
          <ContactSection />
        </main>

        <Footer />
        <PortfolioAssistant />
      </div>
    </MotionConfig>
  );
}

export default App;
