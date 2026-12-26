export type SkillMaturity = 'Experienced' | 'Currently Learning';

export interface SkillItem {
  name: string;
  maturity: SkillMaturity;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon:
    | 'server'
    | 'layout'
    | 'sparkles'
    | 'database'
    | 'cloud'
    | 'layers';
  accent: 'blue' | 'violet';
  skills: SkillItem[];
}

export type DiagramId =
  | 'fullstack-flow'
  | 'springboot-arch'
  | 'rag-pipeline'
  | 'llm-gateway'
  | 'ai-agent'
  | 'docker-cloud'
  | 'project-rag'
  | 'project-support'
  | 'project-dev-assistant'
  | 'project-analytics'
  | 'project-finopsx'
  | 'project-igtb';

export type ProjectStatus = 'Production Project' | 'Reference Architecture';

export interface ProjectCaseStudy {
  id: string;
  code: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  description: string;
  businessProblem: string;
  solution: string;
  architecture: string;
  diagramId: DiagramId;
  technologies: string[];
  contributions: string[];
  challenges: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface AiLabExperiment {
  id: string;
  number: string;
  title: string;
  focusTag: string;
  explanation: string;
  implementationNote: string;
  stack: string[];
  codeLanguage: 'java' | 'json';
  codeSnippet: string;
  repoUrl?: string;
  demoUrl?: string;
}

export interface ArchitectureDiagramSpec {
  id: DiagramId;
  tabLabel: string;
  title: string;
  summary: string;
  keyPatterns: string[];
  resilienceFocus: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  jobTitle: string;
  dates: string;
  location: string;
  isPlaceholder: boolean;
  technologies: string[];
  responsibilities: string[];
  contributions: string[];
  verifiedAchievements: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
  isPlaceholder: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Certification' | 'Technical Training' | 'AI & Cloud Learning';
  status: string;
  isPlaceholder: boolean;
}

export interface FeaturedRepo {
  name: string;
  description: string;
  technologies: string[];
  focus: string;
  url?: string;
  isPlaceholder?: boolean;
}

export interface ProfileConfig {
  displayName: string;
  fullName: string;
  designation: string;
  heroHeadline: string;
  heroDescription: string;
  availabilityBadge: string;
  location: string;
  email: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  resumeDownloadName: string;
  /** Optional Formspree or Web3Forms endpoint for live background submissions */
  contactFormEndpoint: string;
  /** Optional secure backend proxy endpoint (e.g. '/api/assistant') for live Gemini/Claude Q&A */
  assistantProxyUrl: string;
  assistantEnabled: boolean;
  isPersonalInfoPlaceholder: boolean;
}
