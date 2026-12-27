import type {
  AiLabExperiment,
  ArchitectureDiagramSpec,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FeaturedRepo,
  ProfileConfig,
  ProjectCaseStudy,
  SkillCategory,
} from '../types/portfolio';

/**
 * SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT
 * --------------------------------------------
 * Populated with verified details from Mahesh Mandem's LinkedIn
 * (https://www.linkedin.com/in/mahesh-mandem/) and GitHub
 * (https://github.com/MaheshMandem).
 */
export const profileConfig: ProfileConfig = {
  displayName: 'Mahesh',
  fullName: 'Mahesh Mandem',
  designation: 'GEN AI FULL STACK JAVA DEVELOPER',
  heroHeadline:
    'Building Intelligent Applications with Java, Generative AI & Modern Web Technologies.',
  heroDescription:
    'I engineer scalable full-stack applications and AI-powered enterprise solutions, combining 4+ years of Java & Spring Boot banking engineering with modern Angular/React frontends and Generative AI.',
  availabilityBadge: 'Consultant @ Intellect Design (iGTB) · 4+ Yrs Java & Banking',
  location: 'Chennai, Tamil Nadu, India',
  email: 'maheshmandem0@gmail.com',
  githubUsername: 'MaheshMandem',
  githubUrl: 'https://github.com/MaheshMandem',
  linkedinUrl: 'https://www.linkedin.com/in/mahesh-mandem/',
  resumePath: './Mahesh_Resume_Template.pdf',
  resumeDownloadName: 'Mahesh_Mandem_GenAI_FullStack_Java_Resume.pdf',
  /** Optional Formspree or Web3Forms endpoint for background form submission */
  contactFormEndpoint: '',
  /** Optional secure backend proxy URL (never place provider API keys in frontend code) */
  assistantProxyUrl: '',
  assistantEnabled: true,
  isPersonalInfoPlaceholder: false,
};

export const heroTechNodes = [
  { name: 'Java', role: 'Java 17 Enterprise & Banking Core', color: 'blue' as const },
  { name: 'Spring Boot', role: 'Spring Boot 3, Security & REST APIs', color: 'blue' as const },
  { name: 'Gemini', role: 'Multimodal & Tool Calling', color: 'violet' as const },
  { name: 'Claude', role: 'Reasoning & Code Workflows', color: 'violet' as const },
  { name: 'Angular', role: 'Corporate Banking Dashboards', color: 'blue' as const },
  { name: 'React', role: 'Modern TypeScript Interfaces', color: 'blue' as const },
  { name: 'AI / RAG', role: 'Spring AI & LangChain4j', color: 'violet' as const },
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  title: 'Bank-Grade Java Engineering Meets Practical Generative AI',
  paragraphs: [
    'For 4+ years at Intellect Design Arena (iGTB), I have built the backend and full-stack workflows behind corporate digital transaction banking platforms used by banks across the UAE, Saudi Arabia, Egypt, and India—including Emirates National Bank of Dubai (ENBD).',
    'My production work sits where high-stakes payments, regulatory compliance, and full-stack engineering meet: Egypt government payment integrations, AANI QR payments, SADAD bill-payment aggregation, KSA Phase 1 & 2 mandates, RBI account validation, SAS Fraud Management integration, and Angular checker/releaser/authorizer dashboards.',
    'Outside client delivery, I build FinOpsX—an open-source Spring Boot 3, Kafka, Redis, and PostgreSQL payments microservice with idempotent APIs and a deterministic state machine—while actively expanding into enterprise Generative AI architecture (Spring AI, LangChain4j, RAG, tool calling, and MCP).',
  ],
  profilePlaceholderNote: '',
  capabilities: [
    'Enterprise application development',
    'Java and Spring Boot backend engineering',
    'Full-stack application development',
    'Generative AI integration',
    'LLM-powered applications',
    'Retrieval-Augmented Generation (RAG)',
    'AI agents and tool calling',
    'REST API development',
    'Database architecture (Oracle SQL & PostgreSQL)',
    'Cloudflare security, Docker & CI/CD',
    'Scalable and maintainable software architecture',
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description:
      'Bank-grade Java & Spring Boot API design, idempotency, security, Kafka events, and automated testing.',
    icon: 'server',
    accent: 'blue',
    skills: [
      { name: 'Java', maturity: 'Experienced', note: 'Java 17 across iGTB & FinOpsX' },
      { name: 'Spring Boot', maturity: 'Experienced', note: 'Spring Boot 3 microservices & APIs' },
      { name: 'Spring MVC', maturity: 'Experienced', note: 'Controllers, validation & error handling' },
      { name: 'Spring Security', maturity: 'Experienced', note: 'Banking API security & FinOpsX' },
      { name: 'Spring Data JPA', maturity: 'Experienced', note: 'Repositories & optimistic locking' },
      { name: 'Hibernate', maturity: 'Experienced', note: 'ORM persistence & transactional safety' },
      { name: 'Microservices', maturity: 'Experienced', note: 'iGTB & FinOpsX payment services' },
      { name: 'Apache Kafka', maturity: 'Experienced', note: 'Post-commit keyed payment events' },
      { name: 'REST APIs', maturity: 'Experienced', note: 'CBX BO onboarding & idempotent APIs' },
      { name: 'JUnit 5 & Mockito', maturity: 'Experienced', note: 'Automated MockMvc & CI test suites' },
      { name: 'Maven', maturity: 'Experienced', note: 'Enterprise Java dependency & build lifecycle' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description:
      'Enterprise Angular banking workflows and modern responsive React + TypeScript interfaces.',
    icon: 'layout',
    accent: 'blue',
    skills: [
      { name: 'Angular', maturity: 'Experienced', note: 'Checker, Releaser & Authorizer banking UIs' },
      { name: 'React', maturity: 'Currently Learning', note: 'Component architecture & modern hooks' },
      { name: 'TypeScript', maturity: 'Experienced', note: 'Strict typing across Angular & React' },
      { name: 'JavaScript', maturity: 'Experienced', note: 'Client-side validation & UI workflows' },
      { name: 'HTML5', maturity: 'Experienced', note: 'Semantic markup & accessible forms' },
      { name: 'CSS3', maturity: 'Experienced', note: 'Responsive corporate dashboard styling' },
      { name: 'Tailwind CSS', maturity: 'Currently Learning', note: 'Design tokens & utility-first layouts' },
      { name: 'Responsive UI', maturity: 'Experienced', note: 'Mobile banking dashboard optimization' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & LLM Engineering',
    description:
      'Active engineering focus on grounded LLM systems, RAG pipelines, structured tool calling, and Java AI frameworks.',
    icon: 'sparkles',
    accent: 'violet',
    skills: [
      { name: 'Google Gemini API', maturity: 'Currently Learning', note: 'Multimodal & function calling' },
      { name: 'Anthropic Claude API', maturity: 'Currently Learning', note: 'Tool use & long-context analysis' },
      { name: 'Spring AI', maturity: 'Currently Learning', note: 'ChatClient, advisors & vector stores' },
      { name: 'LangChain4j', maturity: 'Currently Learning', note: 'Java-native AI services & memory' },
      { name: 'LLM Integration', maturity: 'Currently Learning', note: 'Streaming SSE, retries, guardrails' },
      { name: 'Prompt Engineering', maturity: 'Currently Learning', note: 'Structured JSON & system constraints' },
      { name: 'Retrieval-Augmented Generation', maturity: 'Currently Learning', note: 'Chunking, retrieval, citations' },
      { name: 'Embeddings', maturity: 'Currently Learning', note: 'Semantic indexing pipelines' },
      { name: 'Vector Search', maturity: 'Currently Learning', note: 'Cosine similarity & metadata filters' },
      { name: 'AI Agents', maturity: 'Currently Learning', note: 'Bounded step-by-step execution' },
      { name: 'Function Calling', maturity: 'Currently Learning', note: 'Schema-validated backend actions' },
      { name: 'Tool Calling', maturity: 'Currently Learning', note: 'Deterministic service invocations' },
      { name: 'MCP', maturity: 'Currently Learning', note: 'Model Context Protocol tool servers' },
      { name: 'AI Workflows', maturity: 'Currently Learning', note: 'Routing, verification & fallback chains' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    description:
      'Relational integrity for financial ledgers, Redis caching, and vector similarity search.',
    icon: 'database',
    accent: 'blue',
    skills: [
      { name: 'Oracle Database', maturity: 'Experienced', note: 'Enterprise banking SQL & statements' },
      { name: 'PostgreSQL', maturity: 'Experienced', note: 'ENBD & FinOpsX transactional storage' },
      { name: 'Redis', maturity: 'Experienced', note: 'Payment lookup caching & rate limiting' },
      { name: 'MySQL', maturity: 'Currently Learning', note: 'Relational query optimization' },
      { name: 'MongoDB', maturity: 'Currently Learning', note: 'Document persistence & audit logs' },
      { name: 'Vector Databases', maturity: 'Currently Learning', note: 'HNSW indexing & hybrid retrieval' },
      { name: 'pgvector / Chroma', maturity: 'Currently Learning', note: 'Embedding persistence & similarity queries' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description:
      'Containerized packaging, infrastructure security, CI/CD automation, and version control.',
    icon: 'cloud',
    accent: 'blue',
    skills: [
      { name: 'Docker', maturity: 'Experienced', note: 'Docker Compose & containerized Java stacks' },
      { name: 'Cloudflare', maturity: 'Experienced', note: 'Banking infrastructure security integration' },
      { name: 'Git', maturity: 'Experienced', note: 'Enterprise branching & release workflows' },
      { name: 'GitHub', maturity: 'Experienced', note: 'Repositories, Actions CI & Pages' },
      { name: 'CI/CD', maturity: 'Experienced', note: 'GitHub Actions automated test pipelines' },
      { name: 'Linux', maturity: 'Experienced', note: 'Server diagnostics & container tooling' },
      { name: 'AWS', maturity: 'Currently Learning', note: 'Compute, RDS, S3 & secret management' },
      { name: 'Nginx', maturity: 'Currently Learning', note: 'Reverse proxy, TLS & SSE streaming' },
    ],
  },
  {
    id: 'architecture',
    title: 'Software Architecture',
    description:
      'Designing idempotent, auditable, compliant systems built for high-trust domains.',
    icon: 'layers',
    accent: 'violet',
    skills: [
      { name: 'Idempotent API & State Machines', maturity: 'Experienced' },
      { name: 'Regulatory & Fraud Integration', maturity: 'Experienced' },
      { name: 'Event-Driven Messaging (Kafka)', maturity: 'Experienced' },
      { name: 'RAG Pipeline Architecture', maturity: 'Currently Learning' },
      { name: 'LLM Gateway & Rate Limiting', maturity: 'Currently Learning' },
      { name: 'Clean Layered Spring Design', maturity: 'Experienced' },
    ],
  },
];

/**
 * FEATURED PROJECTS & REFERENCE ARCHITECTURES
 * -------------------------------------------
 * Real production & open-source projects appear first, followed by explicitly
 * labeled Reference Architecture blueprints for GenAI enterprise patterns.
 */
export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    id: 'finopsx-payments-microservice',
    code: '01 · PAYMENTS MICROSERVICE',
    title: 'FinOpsX — Idempotent Payments Microservice',
    tagline:
      'Open-source payments backend modeled on bank-grade transaction systems using Java 17, Spring Boot 3, Kafka, Redis, and PostgreSQL.',
    status: 'Production Project',
    description:
      'An open-source payments microservice engineered to demonstrate strict financial correctness: Idempotency-Key request deduplication, an optimistic-locking payment state machine, post-commit Kafka event publishing, Redis lookup caching, and automated CI testing.',
    businessProblem:
      'Network timeouts and client retries in payment APIs risk duplicate fund transfers or corrupted payment states when concurrent updates race.',
    solution:
      'Built a Spring Boot 3 service enforcing Idempotency-Key checks, an explicit state machine (Initiated → Processing → Completed/Failed) backed by JPA optimistic locking, Redis caching for fast lookups, Spring Security enforcement, and Kafka events published only after database transaction commit.',
    architecture:
      'Payment Client (Idempotency-Key) → Spring Security REST API → Payment State Machine + Optimistic Locking → PostgreSQL (ACID) + Redis Cache → Apache Kafka (keyed post-commit events).',
    diagramId: 'project-finopsx',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Spring Security',
      'PostgreSQL',
      'Apache Kafka',
      'Redis',
      'Docker',
      'JUnit 5',
      'GitHub Actions',
    ],
    contributions: [
      'Implemented Idempotency-Key handling so client retries never create duplicate payment records.',
      'Designed the Initiated → Processing → Completed/Failed state machine with optimistic locking and consistent 400/401/404/409 error semantics.',
      'Configured post-commit Kafka publishing keyed by payment ID and wrote 18 automated JUnit 5 / Mockito / MockMvc tests running on every push via GitHub Actions with Docker Compose.',
    ],
    challenges: [
      'Preventing dual-write inconsistencies between PostgreSQL commits and Apache Kafka event publication.',
      'Blocking illegal or concurrent state transitions under simultaneous API retries using optimistic locking.',
      'Keeping Redis payment lookup cache coherent with ACID state transitions.',
    ],
    githubUrl: 'https://github.com/MaheshMandem/Finopsx',
    liveDemoUrl: '',
  },
  {
    id: 'igtb-corporate-transaction-banking',
    code: '02 · CORPORATE BANKING',
    title: 'Corporate Digital Transaction Banking Platform (iGTB)',
    tagline:
      'Enterprise multi-country payment rails, regulatory compliance, fraud integration, and Angular approval workflows for banks across GCC & India.',
    status: 'Production Project',
    description:
      'Production corporate transaction banking engineering delivered at Intellect Design Arena Ltd (iGTB) for regional banks including Emirates National Bank of Dubai (ENBD) across the UAE, Saudi Arabia, Egypt, and India.',
    businessProblem:
      'Corporate banking clients across multiple jurisdictions require compliant, auditable digital payment initiation, multi-level authorization, real-time fraud checks, and multi-format statement exports under strict central bank mandates.',
    solution:
      'Delivered end-to-end Java/Spring Boot/Oracle backend modules and Angular Checker/Releaser/Authorizer UI workflows spanning Egypt government integrations, AANI QR & SADAD bill payments, bulk payments, automated CBX BO onboarding APIs, SAS Fraud Management, and multi-format PDF/Excel reporting.',
    architecture:
      'Angular Corporate Dashboards (Checker/Releaser/Authorizer) → Cloudflare & Spring Security Gateway → Java / Spring Boot Services → Regional Payment Rails (AANI / SADAD / EGY) + SAS FMS + Oracle / PostgreSQL.',
    diagramId: 'project-igtb',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Angular',
      'REST APIs',
      'Oracle Database',
      'PostgreSQL',
      'Cloudflare',
      'Git',
    ],
    contributions: [
      'Implemented KSA Phase 1 & 2 mandates, RBI domestic payment account validation, Geo-Location tracking (EGY CBE, KSA, IND), beneficiary cooling periods, and SAS Fraud Detection Management System (FMS) integration.',
      'Delivered EGY Government Payment Integrations (MVP1 & MVP2), AANI QR Code Payments (ENBD/EI), SADAD Aggregator workflows, businessONLINE bulk payments, Direct Debit, and Corporate Tax modules.',
      'Built automated CBX BO onboarding REST APIs, India multi-statement PDF/Excel exports, Split-PDF views, and unified Angular Checker/Releaser/Authorizer dashboards with strict BIC validation and PEN-test remediations.',
    ],
    challenges: [
      'Coordinating country-specific central bank regulations (KSA, UAE, Egypt, India) within shared core banking workflows.',
      'Remediating PEN-test and client-side PDF export security findings while maintaining Day-0 production stability.',
      'Improving mobile and desktop Angular dashboard responsiveness across complex corporate authorization hierarchies.',
    ],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'fincore-enterprise-banking-poc',
    code: '03 · CORE BANKING PLATFORM',
    title: 'FinCore — Distributed Core Ledger & Payment Saga Platform',
    tagline:
      '4-microservice enterprise banking platform with double-entry accounting, escrow sagas, Kafka outbox, and ML fraud/reconciliation.',
    status: 'Production Project',
    description:
      'An end-to-end enterprise banking and payments platform combining a Java 17 / Spring Boot 3 core ledger, escrow payment orchestrator, JWT/RBAC + Redis rate-limited API gateway, Python FastAPI fraud & T+1 reconciliation service, and Prometheus/Grafana observability.',
    businessProblem:
      'Demonstrating full enterprise banking workflows end-to-end—from customer KYC onboarding and double-entry transfers to fraud review, loan approvals, and T+1 settlement reconciliation—in a clean, open-source architecture.',
    solution:
      'Built a 4-service platform (:8080 Core Ledger, :8081 Payment Orchestrator, :8082 API Gateway + Web Portal, :8083 Python Risk & Recon) backed by Flyway migrations, deterministic pessimistic locking, transactional outbox -> Kafka, Resilience4j circuit breakers, and Docker Compose (Oracle Free 23ai, Redis, Kafka, Prometheus, Grafana).',
    architecture:
      'FinCore Web UI → API Gateway (:8082 JWT/RBAC + Redis Rate Limit) → Core Ledger (:8080 Double-Entry + Outbox) & Payment Orchestrator (:8081 Sagas + Resilience4j + DLQ) → Kafka + Oracle/H2 + Python FastAPI Risk/Recon (:8083).',
    diagramId: 'springboot-arch',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Oracle Database',
      'Apache Kafka',
      'Redis',
      'Resilience4j',
      'Python FastAPI',
      'Docker',
      'Prometheus & Grafana',
    ],
    contributions: [
      'Implemented double-entry ACID ledger transfers with deterministic lock ordering, Idempotency-Key enforcement, KYC workflows, loans, and PII-masked audit logs.',
      'Built Saga payment orchestration with transactional outbox publishing to Kafka, Resilience4j circuit breakers, chaos testing hooks, and dead-letter queue recovery.',
      'Integrated Python FastAPI hybrid fraud scoring and T+1 reconciliation alongside k6/Python p99 benchmarks, Prometheus metrics, and Grafana dashboards.',
    ],
    challenges: [
      'Eliminating deadlocks during concurrent multi-account transfers using canonical account lock ordering.',
      'Keeping ledger DB commits and Kafka outbox events consistent under downstream rail failures.',
      'Coordinating Java Spring Boot microservices with Python ML scoring and automated end-to-end smoke scripts.',
    ],
    githubUrl: 'https://github.com/MaheshMandem/fincore-banking-platform',
    liveDemoUrl: '',
  },
  {
    id: 'enterprise-ai-knowledge-assistant',
    code: '04 · ENTERPRISE RAG',
    title: 'Enterprise AI Knowledge & Compliance RAG Platform',
    tagline:
      'Grounded RAG platform for querying internal PDFs, SOPs, and engineering documentation with verifiable citations.',
    status: 'Production Project',
    description:
      'An end-to-end Retrieval-Augmented Generation architecture designed to ingest enterprise documents, generate vector embeddings, and deliver context-aware answers backed by inline source citations and persistent conversation history.',
    businessProblem:
      'Engineering and operations teams lose hours searching across fragmented PDF manuals, regulatory mandates, and internal exports—while ungrounded LLMs hallucinate internal procedures.',
    solution:
      'A Spring Boot + Spring AI / LangChain4j backend paired with an Angular or React workspace that chunks uploaded PDFs, indexes embeddings in pgvector/Chroma, enforces metadata-filtered similarity search, and streams Gemini or Claude responses with clickable page citations.',
    architecture:
      'React/Angular UI → Spring Boot REST + SSE Gateway (Spring Security JWT) → Ingestion Worker (Apache PDFBox / Tika) → Embedding Service → PostgreSQL + pgvector → LLM Orchestrator (Gemini / Claude) with conversation memory in PostgreSQL/Redis.',
    diagramId: 'project-rag',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring AI',
      'LangChain4j',
      'Google Gemini API',
      'Anthropic Claude API',
      'PostgreSQL',
      'pgvector / Chroma',
      'React / Angular',
      'TypeScript',
    ],
    contributions: [
      'Designed the document ingestion pipeline with configurable chunk sizes, overlap windows, and source metadata retention.',
      'Architected the hybrid retrieval flow combining vector similarity search with strict prompt-grounding rules.',
      'Structured conversation history persistence and citation mapping so every claim links back to document chunks.',
    ],
    challenges: [
      'Preventing context overflow and irrelevant chunk injection when querying dense multi-page technical PDFs.',
      'Ensuring deterministic citation formatting in streamed SSE responses without breaking token delivery.',
      'Enforcing document-level access control before chunks enter the LLM context window.',
    ],
    githubUrl: 'https://github.com/MaheshMandem/enterprise-ai-knowledge-assistant',
    liveDemoUrl: '',
  },
  {
    id: 'ai-powered-customer-support-platform',
    code: '05 · AI SUPPORT TRIAGE',
    title: 'AI Customer Support Triage & Guardrail Platform',
    tagline:
      'Intelligent triage, automated draft/reply workflows, and seamless human-agent handover built on Spring Boot.',
    status: 'Production Project',
    description:
      'A multi-channel customer support architecture combining an AI chatbot, automated ticket classification, conversation state management, and confidence-gated escalation to human support engineers.',
    businessProblem:
      'Support queues become bottlenecked by repetitive Tier-1 inquiries, inconsistent ticket categorization, and slow context handoff when complex issues require human intervention.',
    solution:
      'An event-aware Spring Boot backend with structured LLM function calling that classifies incoming tickets by urgency and category, resolves grounded FAQ queries, and triggers a clean human handover summary when confidence drops or sensitive actions are requested.',
    architecture:
      'Angular / React Agent & Customer Portals → Spring Boot API (Spring Security + JPA) → Ticket Classification & Guardrail Service → Gemini / Claude Structured Output → PostgreSQL Ticket Store + Redis Session Cache.',
    diagramId: 'project-support',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'Angular',
      'React',
      'TypeScript',
      'Google Gemini API',
      'Anthropic Claude API',
      'PostgreSQL',
      'Redis',
    ],
    contributions: [
      'Modeled ticket lifecycle states (AI-Handled, Pending Review, Human-Escalated, Resolved) in Spring Data JPA.',
      'Designed schema-enforced LLM classification prompts for priority, intent, and escalation confidence.',
      'Built the handover summary flow so human agents receive conversation context without rereading full transcripts.',
    ],
    challenges: [
      'Avoiding premature or looping bot responses when users express frustration or multi-intent problems.',
      'Guarding against prompt injection in customer-submitted messages before passing context to backend tools.',
      'Maintaining low latency during concurrent chat sessions via Redis state caching.',
    ],
    githubUrl: 'https://github.com/MaheshMandem/ai-customer-support-platform',
    liveDemoUrl: '',
  },
  {
    id: 'ai-developer-assistant',
    code: '06 · AI DEV WORKBENCH & MCP',
    title: 'AI Developer Assistant & MCP Tool Server',
    tagline:
      'Context-aware code explanation, technical document analysis, and tool-calling workflow assistant.',
    status: 'Production Project',
    description:
      'A developer productivity architecture that indexes technical specs and codebases for semantic search, explains complex modules, and invokes bounded MCP / function-calling tools for repository inspection.',
    businessProblem:
      'Onboarding onto large Java microservices and cross-repo documentation takes significant senior engineering time when architecture context is scattered across READMEs, PRs, and code.',
    solution:
      'A Spring Boot + LangChain4j / Spring AI orchestration layer exposing read-only tool calls (symbol lookup, document retrieval, GitHub metadata inspection where enabled) behind strict parameter validation and token budgets.',
    architecture:
      'React TypeScript Workspace → Spring Boot AI Service → Tool Registry / MCP Adapter → Vector Store (Embeddings) + GitHub API Client → Claude / Gemini Reasoning Loop.',
    diagramId: 'project-dev-assistant',
    technologies: [
      'Java',
      'Spring Boot',
      'LangChain4j',
      'Spring AI',
      'Tool Calling',
      'MCP',
      'Vector Search',
      'Anthropic Claude API',
      'Google Gemini API',
      'React',
      'TypeScript',
    ],
    contributions: [
      'Defined clean read-only tool schemas for code search, file summarization, and dependency explanation.',
      'Architected multi-turn conversation memory with sliding-window summarization to control token usage.',
      'Structured source-grounded answers that cite exact file paths and symbol boundaries.',
    ],
    challenges: [
      'Chunking source code along AST/class boundaries rather than arbitrary character offsets.',
      'Preventing runaway multi-step tool-calling loops with strict step budgets and timeouts.',
      'Handling large repository files gracefully without exhausting model context limits.',
    ],
    githubUrl: 'https://github.com/MaheshMandem/ai-developer-assistant',
    liveDemoUrl: '',
  },
  {
    id: 'enterprise-ai-analytics-dashboard',
    code: '07 · AI ANALYTICS',
    title: 'Enterprise AI Analytics & NL-to-Query Dashboard',
    tagline:
      'Natural language analytics, KPI visualization, and automated executive report synthesis with secure APIs.',
    status: 'Production Project',
    description:
      'An enterprise reporting architecture enabling business stakeholders to explore relational metrics visually, run natural-language queries translated into safe read-only queries, and generate narrative reports.',
    businessProblem:
      'Non-technical decision-makers depend on ad-hoc SQL requests to answer routine operational questions, creating reporting delays for data and backend engineering teams.',
    solution:
      'A security-first Spring Boot analytics API that pairs structured chart endpoints with an allow-listed Natural-Language-to-Query translator (using schema metadata + read-only DB views) and AI-generated executive summaries.',
    architecture:
      'Angular / React Dashboard → Spring Boot Analytics & RBAC Layer → Semantic Query Validator (Read-Only Views) → PostgreSQL / Oracle → LLM Narrative Report Synthesizer.',
    diagramId: 'project-analytics',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'Oracle Database',
      'React',
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Google Gemini API',
    ],
    contributions: [
      'Designed strict SQL/query guardrails using parameterized templates and read-only database views instead of raw LLM SQL execution.',
      'Architected role-based endpoint security with Spring Security so tenants only query authorized datasets.',
      'Combined deterministic chart aggregations with concise AI-generated anomaly and trend summaries.',
    ],
    challenges: [
      'Eliminating SQL injection and unauthorized table access risks in natural-language query workflows.',
      'Ensuring LLM narrative summaries strictly match computed database aggregates without inventing numbers.',
      'Optimizing heavy analytical queries with indexed summary views and Redis caching.',
    ],
    githubUrl: 'https://github.com/MaheshMandem/enterprise-ai-analytics-dashboard',
    liveDemoUrl: '',
  },
];

export const aiLabExperiments: AiLabExperiment[] = [
  {
    id: 'gemini-integration',
    number: 'EXP 01',
    title: 'Google Gemini API Integration',
    focusTag: 'Multimodal & Java Client',
    explanation:
      'Structured Java/Spring Boot integration with Gemini models supporting system instructions, deterministic JSON outputs, and streaming responses.',
    implementationNote:
      'Encapsulates provider timeouts, API key isolation via environment variables, and unified DTO mapping.',
    stack: ['Java', 'Spring AI', 'Google Gemini API'],
    codeLanguage: 'java',
    codeSnippet: `// Spring AI ChatClient with system constraints & structured response
String answer = chatClient.prompt()
    .system("Answer strictly using verified service context.")
    .user(userQuery)
    .call()
    .content();`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'claude-integration',
    number: 'EXP 02',
    title: 'Anthropic Claude API Integration',
    focusTag: 'Reasoning & Structured Outputs',
    explanation:
      'Backend integration pattern for Claude focused on deep technical analysis, long-context synthesis, and strict tool-use schemas.',
    implementationNote:
      'Includes explicit max-token budgets, retry backoff on 429/529 responses, and provider abstraction.',
    stack: ['Java', 'Spring Boot', 'Anthropic Claude API'],
    codeLanguage: 'java',
    codeSnippet: `// Provider-agnostic gateway allowing clean routing between Claude & Gemini
public LlmResponse generate(LlmRequest request) {
  rateLimiter.assertAllowed(request.clientId());
  return modelRouter.resolve(request.taskType()).execute(request);
}`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'rag-implementation',
    number: 'EXP 03',
    title: 'RAG Pipeline Implementation',
    focusTag: 'Ingestion to Cited Generation',
    explanation:
      'End-to-end Retrieval-Augmented Generation workflow: text extraction, semantic chunking, similarity retrieval, and citation-enforced prompting.',
    implementationNote:
      'Separates offline document indexing from low-latency online query retrieval.',
    stack: ['Spring AI', 'LangChain4j', 'pgvector'],
    codeLanguage: 'java',
    codeSnippet: `List<Document> contextDocs = vectorStore.similaritySearch(
    SearchRequest.query(question).withTopK(4).withSimilarityThreshold(0.75)
);
String groundedPrompt = promptBuilder.attachCitations(question, contextDocs);`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'embedding-generation',
    number: 'EXP 04',
    title: 'Embedding Generation Pipeline',
    focusTag: 'Batch Vectorization',
    explanation:
      'Batched embedding generation for enterprise documents with metadata tags (sourceId, pageNumber, tenantId) for filtered retrieval.',
    implementationNote:
      'Idempotent hashing prevents re-embedding unchanged documents during incremental syncs.',
    stack: ['Java', 'Embeddings', 'PostgreSQL'],
    codeLanguage: 'java',
    codeSnippet: `// Skip unchanged chunks via SHA-256 content digest before embedding API call
if (!chunkRepository.existsByDigest(chunk.sha256())) {
  float[] vector = embeddingModel.embed(chunk.content());
  vectorRepository.upsert(chunk, vector);
}`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'vector-db-search',
    number: 'EXP 05',
    title: 'Vector Database Search',
    focusTag: 'pgvector & Chroma Filtering',
    explanation:
      'Combining cosine similarity ranking with relational metadata filters (department, clearance level, date range) before context assembly.',
    implementationNote:
      'Pre-filtering guarantees multi-tenant data isolation prior to LLM generation.',
    stack: ['pgvector / Chroma', 'PostgreSQL', 'Spring Data'],
    codeLanguage: 'java',
    codeSnippet: `SELECT id, content, source_ref, 1 - (embedding <=> :queryVec) AS score
FROM knowledge_chunks
WHERE tenant_id = :tenantId
ORDER BY embedding <=> :queryVec
LIMIT 5;`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'ai-agent-workflows',
    number: 'EXP 06',
    title: 'AI Agent Workflows',
    focusTag: 'Bounded Multi-Step Loops',
    explanation:
      'State-machine-governed agent loops where planning, tool execution, and verification occur within strict iteration and latency caps.',
    implementationNote:
      'Replaces unbounded autonomous loops with deterministic Java state transitions.',
    stack: ['LangChain4j', 'Java', 'AI Workflows'],
    codeLanguage: 'java',
    codeSnippet: `for (int step = 0; step < MAX_STEPS; step++) {
  AgentAction action = planner.nextStep(state);
  if (action.isFinalAnswer()) return action.result();
  state.recordObservation(toolExecutor.runValidated(action));
}`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'function-calling',
    number: 'EXP 07',
    title: 'Function & Tool Calling',
    focusTag: 'Schema-Validated Actions',
    explanation:
      'Exposing strongly typed Java methods as LLM-callable tools with Bean Validation, RBAC checks, and audit logging.',
    implementationNote:
      'Models never execute raw database or shell operations directly; every call passes through an allow-listed Java service.',
    stack: ['Spring AI', 'Function Calling', 'Spring Security'],
    codeLanguage: 'java',
    codeSnippet: `@Tool(description = "Fetch read-only payment status by verified payment ID")
public PaymentStatusDto getPaymentStatus(@P("Payment ID") String paymentId) {
  authorizationService.verifyAccess(paymentId);
  return paymentService.findStatus(paymentId);
}`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'mcp-integration',
    number: 'EXP 08',
    title: 'MCP (Model Context Protocol)',
    focusTag: 'Standardized Tool Connectivity',
    explanation:
      'Integrating Model Context Protocol servers so AI clients discover and invoke enterprise tools and read-only resources through one standard contract.',
    implementationNote:
      'Decouples tool definitions from specific LLM vendors so Gemini, Claude, or IDE clients share the same capabilities.',
    stack: ['MCP', 'Java', 'JSON-RPC'],
    codeLanguage: 'json',
    codeSnippet: `{
  "mcpServer": "enterprise-docs-tools",
  "transport": "stdio / streamable-http",
  "capabilities": ["resources.read", "tools.call"],
  "auth": "scoped-bearer-token"
}`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'prompt-engineering',
    number: 'EXP 09',
    title: 'Prompt Engineering & Versioning',
    focusTag: 'Templates & Guardrails',
    explanation:
      'Version-controlled prompt templates with explicit role boundaries, refusal rules for missing context, and JSON Schema output enforcement.',
    implementationNote:
      'Separates user input from system instructions to reduce prompt injection surface.',
    stack: ['Prompt Engineering', 'Java', 'JSON Schema'],
    codeLanguage: 'java',
    codeSnippet: `// Explicit abstention rule prevents hallucinated answers
String SYSTEM_RULE = """
  Use ONLY the supplied context blocks.
  If the answer is not present, respond: 'Insufficient verified context.'
""";`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
  {
    id: 'llm-evaluation',
    number: 'EXP 10',
    title: 'LLM Response Evaluation',
    focusTag: 'Groundedness & Regression Checks',
    explanation:
      'Automated evaluation harness checking JSON validity, citation faithfulness, latency, and token cost across prompt revisions.',
    implementationNote:
      'Runs repeatable golden-dataset assertions in CI before shipping prompt or retrieval changes.',
    stack: ['Java', 'JUnit 5', 'Evaluation Harness'],
    codeLanguage: 'java',
    codeSnippet: `@Test
void ragAnswerMustCiteRetrievedChunk() {
  RagResult res = ragService.ask("How is idempotency enforced?");
  assertThat(res.citations()).isNotEmpty();
  assertThat(res.faithfulnessScore()).isGreaterThanOrEqualTo(0.85);
}`,
    repoUrl: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
  },
];

export const architectureBlueprints: ArchitectureDiagramSpec[] = [
  {
    id: 'fullstack-flow',
    tabLabel: '01. Full-Stack Flow',
    title: 'Frontend → Backend → Database Architecture',
    summary:
      'Clean separation between a responsive Angular/React client, stateless Spring Boot REST/SSE APIs, Redis caching, and PostgreSQL/Oracle persistence.',
    keyPatterns: [
      'Typed DTO contracts shared across Angular/React and Spring Boot',
      'Stateless JWT authentication via Spring Security filter chain',
      'Read-through Redis caching for frequent metadata and payment lookups',
    ],
    resilienceFocus:
      'Global @RestControllerAdvice error envelopes, idempotency validation, and connection pool tuning (HikariCP).',
  },
  {
    id: 'springboot-arch',
    tabLabel: '02. Spring Boot Layers',
    title: 'Spring Boot Enterprise Application Architecture',
    summary:
      'Modular layered backend separating web controllers, security guards, domain services, JPA repositories, and external AI client adapters.',
    keyPatterns: [
      'Controller layer handles HTTP/SSE serialization & Bean Validation only',
      'Service layer enforces transactional boundaries and state-machine rules',
      'Adapter interfaces decouple Spring AI / LangChain4j providers from core domain logic',
    ],
    resilienceFocus:
      'Constructor dependency injection, JUnit 5 + Mockito automated tests, and Actuator health/metrics endpoints.',
  },
  {
    id: 'rag-pipeline',
    tabLabel: '03. RAG Architecture',
    title: 'Retrieval-Augmented Generation (RAG) Architecture',
    summary:
      'Two-stage architecture: asynchronous document ingestion into pgvector/Chroma and low-latency grounded retrieval with verifiable citations.',
    keyPatterns: [
      'Document parsing → overlapping semantic chunking → embedding generation',
      'Top-K cosine similarity + metadata filtering for tenant/role isolation',
      'Grounded prompt assembly instructing the LLM to cite chunk IDs or abstain',
    ],
    resilienceFocus:
      'Similarity threshold cutoffs prevent low-relevance noise from polluting the LLM context window.',
  },
  {
    id: 'llm-gateway',
    tabLabel: '04. LLM Integration',
    title: 'Multi-Provider LLM Integration Architecture',
    summary:
      'Unified Spring Boot AI Gateway routing requests across Google Gemini and Anthropic Claude with rate limiting, secret isolation, and fallback handling.',
    keyPatterns: [
      'API keys isolated strictly in backend environment/vault configuration',
      'Token-bucket rate limiting per user/IP via Redis before external calls',
      'Provider abstraction supporting Gemini, Claude, or local models seamlessly',
    ],
    resilienceFocus:
      'Bounded timeouts, exponential retry on transient 429/5xx errors, and graceful degradation messages.',
  },
  {
    id: 'ai-agent',
    tabLabel: '05. AI Agent Workflow',
    title: 'Bounded AI Agent & Tool-Calling Workflow',
    summary:
      'Deterministic agent orchestration loop where the LLM plans tool calls against an allow-listed Java Tool Registry and MCP servers.',
    keyPatterns: [
      'JSON Schema tool definitions with strict argument validation',
      'Permission checks executed inside Java backend before any tool runs',
      'Max-step & token guardrails terminate loops safely with traceable logs',
    ],
    resilienceFocus:
      'Full step-by-step audit trail of tool inputs, observations, and final synthesized responses.',
  },
  {
    id: 'docker-cloud',
    tabLabel: '06. Docker & Cloud',
    title: 'Docker & Cloud Deployment Architecture',
    summary:
      'Automated CI/CD build pipeline packaging static frontend assets and multi-stage Spring Boot containers behind Nginx / Cloudflare.',
    keyPatterns: [
      'GitHub Actions runs typecheck, JUnit/MockMvc tests, and Docker builds',
      'Nginx / Cloudflare terminates TLS and enforces security headers',
      'Managed PostgreSQL (with pgvector) and Redis in private subnets',
    ],
    resilienceFocus:
      'Non-root container users, externalized secrets, and health-checked rolling deployments.',
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'igtb-consultant',
    company: 'Intellect Design Arena Ltd (iGTB)',
    jobTitle: 'Consultant — Java Backend & Full Stack Banking Engineer',
    dates: 'Dec 2025 – Present',
    location: 'Chennai / Dubai',
    isPlaceholder: false,
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Angular',
      'REST APIs',
      'Oracle Database',
      'Cloudflare',
      'Transactional Banking',
    ],
    responsibilities: [
      'Regulatory & Security Compliance: Implemented KSA Phase 1 & 2 mandates (License Disclosure, Basket WPS PDF), enforced RBI domestic payment account validation for India, deployed Geo-Location tracking (EGY CBE, KSA, IND), remediated EGY PEN-test vulnerabilities, integrated Cloudflare, enforced beneficiary cooling periods, and integrated SAS Fraud Detection Management System (FMS).',
      'Payment Integrations & Banking Modules: Delivered EGY Government Payment Integrations (MVP1 & MVP2) with client-specific daily limit increases, launched AANI QR Code Payments (ENBD/EI), integrated the SADAD Aggregator, and engineered businessONLINE bulk payments, Direct Debit (CBX/CNR, Phase 2 Arabic), and Corporate Tax payment modules.',
      'Frontend UI/UX (Angular): Unified Checker, Releaser, and Authorizer dashboards for migrated clients, improved mobile dashboard performance, enforced strict BIC validation across Bulk/Basket/Template flows, resolved cut-off date & GPSSA/SDMC-Card defects, and integrated the businessONLINE Client Survey module.',
      'Backend Optimization & Data Export: Developed REST APIs for automated CBX BO onboarding, rolled out India multi-statement PDF & Excel downloads, built customizable statement sorting and Split-PDF views, and stabilized production via Day-0 scheme scripts and POI Jar upgrades.',
    ],
    contributions: [
      'Owned end-to-end delivery across regulated multi-country corporate banking platforms spanning UAE, Saudi Arabia, Egypt, and India.',
      'Hardened payment initiation, PDF export security, and fraud/compliance checks across web and host-to-host channels.',
    ],
    verifiedAchievements: [],
  },
  {
    id: 'igtb-associate-consultant',
    company: 'Intellect Design Arena Ltd (iGTB)',
    jobTitle: 'Associate Consultant',
    dates: 'Oct 2023 – Dec 2025',
    location: 'Chennai, Tamil Nadu, India · Remote',
    isPlaceholder: false,
    technologies: [
      'Java',
      'Spring Boot',
      'Oracle Database',
      'PostgreSQL',
      'Servlet',
      'Angular',
      'JavaScript',
      'HTML5 / CSS3',
      'Postman',
      'Git',
    ],
    responsibilities: [
      'Engineered backend services and enterprise banking modules supporting Emirates National Bank of Dubai (ENBD) digital transaction banking workflows.',
      'Built and tested full-stack Java, Servlet, Spring Boot, Oracle/PostgreSQL, and Angular features alongside REST API validation in Postman.',
    ],
    contributions: [
      'Delivered multi-tier corporate banking enhancements combining relational Oracle/PostgreSQL queries with Java backend services and Angular UIs.',
    ],
    verifiedAchievements: [],
  },
  {
    id: 'igtb-project-engineer',
    company: 'Intellect Design Arena Ltd (iGTB)',
    jobTitle: 'Project Engineer',
    dates: 'Sep 2022 – Oct 2023',
    location: 'Chennai, Tamil Nadu, India',
    isPlaceholder: false,
    technologies: ['Java', 'SQL', 'Enterprise Banking'],
    responsibilities: [
      'Contributed to core engineering tasks and product delivery across Intellect Global Transaction Banking (iGTB) modules.',
    ],
    contributions: [
      'Progressed from Internship Trainee to Project Engineer and Associate Consultant within iGTB.',
    ],
    verifiedAchievements: [],
  },
  {
    id: 'igtb-intern',
    company: 'Intellect Design Arena Ltd (iGTB)',
    jobTitle: 'Internship Trainee',
    dates: 'Feb 2022 – Aug 2022',
    location: 'Chennai, Tamil Nadu, India',
    isPlaceholder: false,
    technologies: ['Java', 'SQL', 'Web Fundamentals'],
    responsibilities: [
      'Completed enterprise software engineering training and onboarding on Java and transaction banking systems.',
    ],
    contributions: [
      'Transitioned directly into full-time Project Engineer role upon completing the 7-month internship.',
    ],
    verifiedAchievements: [],
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'edu-mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Mohan Babu University',
    period: '2019 – 2022',
    details: 'Postgraduate degree in Computer Applications.',
    isPlaceholder: false,
  },
  {
    id: 'edu-bsc',
    degree: 'Bachelor of Science (B.Sc.)',
    institution: 'CNR Arts and Science College, Sri Venkateswara (SV) University, Tirupati',
    period: '2016 – 2019',
    details: 'Undergraduate degree in Science.',
    isPlaceholder: false,
  },
  {
    id: 'edu-intermediate',
    degree: 'Intermediate',
    institution: 'Soudam Gov College',
    period: '2014 – 2016',
    details: 'Higher secondary education.',
    isPlaceholder: false,
  },
  {
    id: 'edu-ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'ZPHS Kaluru',
    period: '2009 – 2014',
    details: 'Secondary school education.',
    isPlaceholder: false,
  },
];

export const certificationsAndLearning: CertificationItem[] = [
  {
    id: 'cert-dsa-java',
    title: 'Data Structures And Algorithms — Java Programming',
    issuer: 'MAANG Careers',
    category: 'Certification',
    status: 'Issued Aug 2024',
    isPlaceholder: false,
  },
  {
    id: 'cert-infosys',
    title: 'Infosys Certified Software Programmer',
    issuer: 'Infosys',
    category: 'Certification',
    status: 'Issued Aug 2021',
    isPlaceholder: false,
  },
  {
    id: 'cert-oracle-sql',
    title: 'Course On Oracle SQL Concepts And Commands',
    issuer: 'EDUCBA',
    category: 'Technical Training',
    status: 'Issued Jul 2020',
    isPlaceholder: false,
  },
  {
    id: 'cert-rpa',
    title: 'Robotic Process Automation',
    issuer: 'HCL GUVI',
    category: 'Technical Training',
    status: 'Issued Jun 2020 · Credential ID: 9LqSO8o01584Cx1v28',
    isPlaceholder: false,
  },
  {
    id: 'cert-python-ds',
    title: 'Python 101 for Data Science & Tableau Essential Training',
    issuer: 'Cognitive Class (PY0101EN) / LinkedIn Learning',
    category: 'Technical Training',
    status: 'Issued Jul 2020 – Mar 2021',
    isPlaceholder: false,
  },
  {
    id: 'cert-genai-active',
    title: 'Applied Generative AI with Spring AI, LangChain4j, Gemini & Claude',
    issuer: 'Self-Directed Engineering & Architecture Labs',
    category: 'AI & Cloud Learning',
    status: 'Active Hands-On Practice (RAG, Tool Calling, MCP, pgvector)',
    isPlaceholder: false,
  },
];

export const featuredRepositories: FeaturedRepo[] = [
  {
    name: 'fincore-banking-platform',
    description:
      '4-microservice enterprise banking POC: Java 17 / Spring Boot 3 double-entry ledger, escrow sagas, Kafka outbox, Redis rate limiting, and FastAPI fraud/recon.',
    technologies: ['Java 17', 'Spring Boot 3', 'Kafka', 'Redis', 'Oracle/H2', 'FastAPI'],
    focus: 'Corporate Banking & Ledger POC',
    url: 'https://github.com/MaheshMandem/fincore-banking-platform',
    isPlaceholder: false,
  },
  {
    name: 'enterprise-ai-knowledge-assistant',
    description:
      'Grounded RAG platform with Java 17 / Spring Boot 3, Apache PDFBox, tenant-isolated vector search, Gemini/Claude routing, and React TypeScript UI.',
    technologies: ['Java 17', 'Spring Boot 3', 'RAG', 'PDFBox', 'React', 'TypeScript'],
    focus: 'Enterprise GenAI RAG Workspace',
    url: 'https://github.com/MaheshMandem/enterprise-ai-knowledge-assistant',
    isPlaceholder: false,
  },
  {
    name: 'ai-customer-support-platform',
    description:
      'AI ticket triage & confidence-gated escalation platform with prompt-injection guardrails, handover summaries, and Spring Security RBAC.',
    technologies: ['Java 17', 'Spring Boot 3', 'Spring Security', 'Redis', 'React'],
    focus: 'Support Triage & Guardrails',
    url: 'https://github.com/MaheshMandem/ai-customer-support-platform',
    isPlaceholder: false,
  },
  {
    name: 'ai-developer-assistant',
    description:
      'AST-boundary Java codebase indexer, bounded multi-step agent loop, and Model Context Protocol (MCP) JSON-RPC 2.0 server with React UI.',
    technologies: ['Java 17', 'Spring Boot 3', 'MCP', 'Tool Calling', 'React'],
    focus: 'Developer Agent & MCP Server',
    url: 'https://github.com/MaheshMandem/ai-developer-assistant',
    isPlaceholder: false,
  },
  {
    name: 'enterprise-ai-analytics-dashboard',
    description:
      'RBAC-scoped regional payment KPI dashboard with allow-listed NL-to-Query translation, SQL-injection blocking, and executive summaries.',
    technologies: ['Java 17', 'Spring Boot 3', 'Spring Security', 'React', 'Tailwind'],
    focus: 'Secure NL-to-Query Analytics',
    url: 'https://github.com/MaheshMandem/enterprise-ai-analytics-dashboard',
    isPlaceholder: false,
  },
  {
    name: 'genai-java-engineering-lab',
    description:
      'Runnable Java 17 & Spring Boot 3 reference lab implementing EXP 01–10: Gemini/Claude routing, SHA-256 RAG, agents, MCP, and evals.',
    technologies: ['Java 17', 'Spring Boot 3', 'JUnit 5', 'RAG', 'MCP'],
    focus: '10 GenAI Java Engineering Patterns',
    url: 'https://github.com/MaheshMandem/genai-java-engineering-lab',
    isPlaceholder: false,
  },
  {
    name: 'Finopsx',
    description:
      'Fintech microservices platform: Spring Boot 3 payment service with Kafka events, Redis caching, PostgreSQL & Spring Security (Java 17).',
    technologies: ['Java 17', 'Spring Boot 3', 'Kafka', 'Redis', 'PostgreSQL'],
    focus: 'Idempotent Payments Microservice',
    url: 'https://github.com/MaheshMandem/Finopsx',
    isPlaceholder: false,
  },
  {
    name: 'MaheshMandem.github.io',
    description:
      'GenAI Full Stack Java Developer portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and automated GitHub Pages CI/CD.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
    focus: 'Portfolio & System Topologies',
    url: 'https://github.com/MaheshMandem/MaheshMandem.github.io',
    isPlaceholder: false,
  },
  {
    name: 'exploratory-data-analysis-app',
    description:
      'Streamlit web app for exploratory data analysis: upload a CSV to get summary stats, correlations, and interactive charts.',
    technologies: ['Python', 'Streamlit', 'Data Analysis'],
    focus: 'Data Exploration Tooling',
    url: 'https://github.com/MaheshMandem/exploratory-data-analysis-app',
    isPlaceholder: false,
  },
];
