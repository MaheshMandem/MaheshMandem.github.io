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
 * Replace the placeholder fields marked `isPlaceholder` or bracketed `[...]`
 * with your verified personal details, real GitHub repository URLs, and resume PDF.
 */
export const profileConfig: ProfileConfig = {
  displayName: 'Mahesh',
  fullName: 'Mahesh Mandem',
  designation: 'GEN AI FULL STACK JAVA DEVELOPER',
  heroHeadline:
    'Building Intelligent Applications with Java, Generative AI & Modern Web Technologies.',
  heroDescription:
    'I engineer scalable full-stack applications and AI-powered enterprise solutions, combining Java backend engineering, modern frontend technologies, and Generative AI to solve real-world problems.',
  availabilityBadge: 'Open to GenAI Full Stack Java Roles',
  location: 'Chennai, India',
  email: 'mahesh.dev@example.com', // Replace with your preferred public contact email
  githubUsername: 'MaheshMandem',
  githubUrl: 'https://github.com/MaheshMandem',
  linkedinUrl: 'https://www.linkedin.com/in/your-linkedin-profile', // Replace with your LinkedIn URL
  resumePath: './Mahesh_Resume_Template.pdf',
  resumeDownloadName: 'Mahesh_GenAI_FullStack_Java_Resume.pdf',
  contactFormEndpoint: '', // Optional: paste your Formspree URL e.g. 'https://formspree.io/f/xxxxxxx'
  assistantProxyUrl: '', // Optional: secure backend proxy URL e.g. '/api/assistant' (never place API keys here)
  assistantEnabled: true,
  isPersonalInfoPlaceholder: true,
};

export const heroTechNodes = [
  { name: 'Java', role: 'Core Enterprise Runtime', color: 'blue' as const },
  { name: 'Spring Boot', role: 'Microservices & REST APIs', color: 'blue' as const },
  { name: 'Gemini', role: 'Multimodal & Tool Calling', color: 'violet' as const },
  { name: 'Claude', role: 'Reasoning & Code Workflows', color: 'violet' as const },
  { name: 'Angular', role: 'Enterprise Web UI', color: 'blue' as const },
  { name: 'React', role: 'Interactive Interfaces', color: 'blue' as const },
  { name: 'AI / RAG', role: 'Spring AI & LangChain4j', color: 'violet' as const },
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  title: 'Bridging Enterprise Java Reliability with Practical Generative AI',
  paragraphs: [
    'I focus on full-stack software engineering where robust Java and Spring Boot backends meet responsive Angular and React interfaces—augmented by production-minded Generative AI integrations.',
    'Rather than treating LLMs as isolated prototypes, I design end-to-end systems with strong API contracts, secure authentication, relational and vector data modeling, retrieval-augmented generation (RAG), and deterministic tool calling.',
    'My engineering interests center on scalable distributed architecture, clean maintainable codebases, automated evaluation pipelines, and intelligent enterprise workflows that remain observable and cost-aware in production.',
  ],
  profilePlaceholderNote:
    'Personal bio specifics (years of experience, domain industries, and location) are kept as placeholders until verified resume details are added in src/data/portfolioData.ts.',
  capabilities: [
    'Enterprise application development',
    'Java and Spring Boot backend engineering',
    'Full-stack application development',
    'Generative AI integration',
    'LLM-powered applications',
    'Retrieval-Augmented Generation (RAG)',
    'AI agents and tool calling',
    'REST API development',
    'Database architecture',
    'Cloud deployment and DevOps',
    'Scalable and maintainable software architecture',
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description:
      'Enterprise API design, security, persistence, and modular service architecture on the JVM.',
    icon: 'server',
    accent: 'blue',
    skills: [
      { name: 'Java', maturity: 'Experienced', note: 'Core language for enterprise services' },
      { name: 'Spring Boot', maturity: 'Experienced', note: 'REST services, auto-config, actuators' },
      { name: 'Spring MVC', maturity: 'Experienced', note: 'Controllers, validation, exception handling' },
      { name: 'Spring Security', maturity: 'Experienced', note: 'JWT, OAuth2, role-based access control' },
      { name: 'Spring Data JPA', maturity: 'Experienced', note: 'Repositories, specifications, pagination' },
      { name: 'Hibernate', maturity: 'Experienced', note: 'ORM mapping, fetch tuning, transactions' },
      { name: 'Microservices', maturity: 'Currently Learning', note: 'Service boundaries & resilience patterns' },
      { name: 'REST APIs', maturity: 'Experienced', note: 'OpenAPI contracts, versioning, status semantics' },
      { name: 'Maven', maturity: 'Experienced', note: 'Multi-module builds & dependency lifecycle' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description:
      'Type-safe, accessible web applications built for complex enterprise workflows.',
    icon: 'layout',
    accent: 'blue',
    skills: [
      { name: 'Angular', maturity: 'Experienced', note: 'Enterprise SPAs, services, reactive forms' },
      { name: 'React', maturity: 'Experienced', note: 'Component composition, hooks, state flows' },
      { name: 'TypeScript', maturity: 'Experienced', note: 'Strict typing & shared API models' },
      { name: 'JavaScript', maturity: 'Experienced', note: 'ES2022+, async flows, browser APIs' },
      { name: 'HTML5', maturity: 'Experienced', note: 'Semantic markup & accessibility landmarks' },
      { name: 'CSS3', maturity: 'Experienced', note: 'Flexbox, Grid, custom properties' },
      { name: 'Tailwind CSS', maturity: 'Experienced', note: 'Design tokens & responsive systems' },
      { name: 'Responsive UI', maturity: 'Experienced', note: 'Mobile-first layouts & keyboard navigation' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & LLM Engineering',
    description:
      'Grounded LLM systems, RAG orchestration, structured tool calling, and Java AI frameworks.',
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
      'Relational data integrity, caching layers, document stores, and vector similarity search.',
    icon: 'database',
    accent: 'blue',
    skills: [
      { name: 'PostgreSQL', maturity: 'Experienced', note: 'Relational schemas, indexing, JSONB' },
      { name: 'MySQL', maturity: 'Experienced', note: 'Transactional queries & schema design' },
      { name: 'MongoDB', maturity: 'Currently Learning', note: 'Flexible document storage & logs' },
      { name: 'Redis', maturity: 'Currently Learning', note: 'Response caching, sessions, rate limits' },
      { name: 'Vector Databases', maturity: 'Currently Learning', note: 'HNSW indexing & hybrid retrieval' },
      { name: 'pgvector / Chroma', maturity: 'Currently Learning', note: 'Embedding persistence & similarity queries' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description:
      'Containerized packaging, version control, automated pipelines, and production web serving.',
    icon: 'cloud',
    accent: 'blue',
    skills: [
      { name: 'Docker', maturity: 'Currently Learning', note: 'Multi-stage Java & Node containers' },
      { name: 'AWS', maturity: 'Currently Learning', note: 'Compute, RDS, S3 & secret management' },
      { name: 'Git', maturity: 'Experienced', note: 'Branching, rebasing & clean history' },
      { name: 'GitHub', maturity: 'Experienced', note: 'PR reviews, Actions & GitHub Pages' },
      { name: 'CI/CD', maturity: 'Currently Learning', note: 'Automated build, test & deploy workflows' },
      { name: 'Linux', maturity: 'Experienced', note: 'Shell tooling, systemd & process inspection' },
      { name: 'Nginx', maturity: 'Currently Learning', note: 'Reverse proxy, TLS & SSE buffering' },
    ],
  },
  {
    id: 'architecture',
    title: 'Software Architecture',
    description:
      'Designing observable, decoupled systems that scale cleanly under enterprise constraints.',
    icon: 'layers',
    accent: 'violet',
    skills: [
      { name: 'Layered & Clean Architecture', maturity: 'Experienced' },
      { name: 'RESTful Contract Design', maturity: 'Experienced' },
      { name: 'JWT & Role-Based Security', maturity: 'Experienced' },
      { name: 'RAG Pipeline Architecture', maturity: 'Currently Learning' },
      { name: 'LLM Gateway & Rate Limiting', maturity: 'Currently Learning' },
      { name: 'Containerized Deployment', maturity: 'Currently Learning' },
    ],
  },
];

/**
 * FEATURED PROJECTS & REFERENCE ARCHITECTURES
 * -------------------------------------------
 * Per portfolio guidelines: Real production projects should appear first once added.
 * The four concepts below are explicitly labeled 'Reference Architecture' so they
 * showcase full-stack Java + GenAI engineering depth without falsely claiming
 * existing production deployments.
 */
export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    id: 'enterprise-ai-knowledge-assistant',
    code: 'PROJECT 01',
    title: 'Enterprise AI Knowledge Assistant',
    tagline:
      'Grounded RAG platform for querying internal PDFs, SOPs, and engineering documentation with verifiable citations.',
    status: 'Reference Architecture',
    description:
      'An end-to-end Retrieval-Augmented Generation architecture designed to ingest enterprise documents, generate vector embeddings, and deliver context-aware answers backed by inline source citations and persistent conversation history.',
    businessProblem:
      'Engineering and operations teams lose hours searching across fragmented PDF manuals, policy docs, and Confluence exports—while ungrounded LLMs hallucinate internal procedures.',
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
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'ai-powered-customer-support-platform',
    code: 'PROJECT 02',
    title: 'AI-Powered Customer Support Platform',
    tagline:
      'Intelligent triage, automated draft/reply workflows, and seamless human-agent handover built on Spring Boot.',
    status: 'Reference Architecture',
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
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'ai-developer-assistant',
    code: 'PROJECT 03',
    title: 'AI Developer Assistant',
    tagline:
      'Context-aware code explanation, technical document analysis, and tool-calling workflow assistant.',
    status: 'Reference Architecture',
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
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'enterprise-ai-analytics-dashboard',
    code: 'PROJECT 04',
    title: 'Enterprise AI Analytics Dashboard',
    tagline:
      'Natural language analytics, KPI visualization, and automated executive report synthesis with secure APIs.',
    status: 'Reference Architecture',
    description:
      'An enterprise reporting architecture enabling business stakeholders to explore relational metrics visually, run natural-language queries translated into safe read-only queries, and generate narrative reports.',
    businessProblem:
      'Non-technical decision-makers depend on ad-hoc SQL requests to answer routine operational questions, creating reporting delays for data and backend engineering teams.',
    solution:
      'A security-first Spring Boot analytics API that pairs structured chart endpoints with an allow-listed Natural-Language-to-Query translator (using schema metadata + read-only DB views) and AI-generated executive summaries.',
    architecture:
      'Angular / React Dashboard → Spring Boot Analytics & RBAC Layer → Semantic Query Validator (Read-Only Views) → PostgreSQL / MySQL → LLM Narrative Report Synthesizer.',
    diagramId: 'project-analytics',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'MySQL',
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
    githubUrl: '',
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
    codeSnippet: `@Tool(description = "Fetch read-only order status by verified order ID")
public OrderStatusDto getOrderStatus(@P("Order ID") String orderId) {
  authorizationService.verifyAccess(orderId);
  return orderService.findStatus(orderId);
}`,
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
  RagResult res = ragService.ask("How is JWT refreshed?");
  assertThat(res.citations()).isNotEmpty();
  assertThat(res.faithfulnessScore()).isGreaterThanOrEqualTo(0.85);
}`,
  },
];

export const architectureBlueprints: ArchitectureDiagramSpec[] = [
  {
    id: 'fullstack-flow',
    tabLabel: '01. Full-Stack Flow',
    title: 'Frontend → Backend → Database Architecture',
    summary:
      'Clean separation between a responsive Angular/React client, stateless Spring Boot REST/SSE APIs, Redis caching, and PostgreSQL persistence.',
    keyPatterns: [
      'Typed DTO contracts shared across Angular/React and Spring Boot',
      'Stateless JWT authentication via Spring Security filter chain',
      'Read-through Redis caching for frequent metadata and session lookups',
    ],
    resilienceFocus:
      'Global @RestControllerAdvice error envelopes, request validation, and connection pool tuning (HikariCP).',
  },
  {
    id: 'springboot-arch',
    tabLabel: '02. Spring Boot Layers',
    title: 'Spring Boot Enterprise Application Architecture',
    summary:
      'Modular layered backend separating web controllers, security guards, domain services, JPA repositories, and external AI client adapters.',
    keyPatterns: [
      'Controller layer handles HTTP/SSE serialization & Bean Validation only',
      'Service layer enforces transactional boundaries and business rules',
      'Adapter interfaces decouple Spring AI / LangChain4j providers from core domain logic',
    ],
    resilienceFocus:
      'Constructor dependency injection, unit-testable domain services, and Actuator health/metrics endpoints.',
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
    title: 'Docker & AWS Cloud Deployment Architecture',
    summary:
      'Automated CI/CD build pipeline packaging static frontend assets and multi-stage Spring Boot containers behind Nginx on AWS.',
    keyPatterns: [
      'GitHub Actions runs typecheck, tests, and multi-stage Docker builds',
      'Nginx reverse proxy terminates TLS and configures SSE streaming headers',
      'Managed RDS PostgreSQL (with pgvector) and ElastiCache Redis in private subnets',
    ],
    resilienceFocus:
      'Non-root container users, externalized secrets, and health-checked rolling deployments.',
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'exp-placeholder-1',
    company: '[Company Name — Replace with Verified Employer]',
    jobTitle: '[Full Stack Java Developer / Software Engineer]',
    dates: '[Month Year – Present / Month Year]',
    location: '[City / Remote]',
    isPlaceholder: true,
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Angular / React',
      'PostgreSQL / MySQL',
      'REST APIs',
      'Docker',
    ],
    responsibilities: [
      '[Placeholder: Replace with your verified backend & frontend development responsibilities — e.g., designing RESTful APIs in Spring Boot and building responsive UI modules.]',
      '[Placeholder: Replace with database schema design, authentication, or integration responsibilities.]',
      '[Placeholder: Replace with code reviews, testing, and deployment collaboration responsibilities.]',
    ],
    contributions: [
      '[Placeholder: Describe real technical contributions you personally delivered without inventing metrics.]',
      '[Placeholder: Note any Generative AI, automation, or architectural improvements introduced in your role.]',
    ],
    verifiedAchievements: [],
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'edu-placeholder-1',
    degree: '[Your Degree — e.g., B.E. / B.Tech / MCA in Computer Science]',
    institution: '[University / College Name]',
    period: '[Start Year – Graduation Year]',
    details:
      '[Placeholder: Add verified academic focus areas such as Data Structures, OOP in Java, DBMS, Operating Systems, and Software Engineering.]',
    isPlaceholder: true,
  },
];

export const certificationsAndLearning: CertificationItem[] = [
  {
    id: 'cert-1',
    title: '[Add Verified Java / Spring / Cloud Certification]',
    issuer: '[Issuing Organization — e.g., Oracle / AWS / VMware]',
    category: 'Certification',
    status: 'Placeholder — Replace with verified credential & ID',
    isPlaceholder: true,
  },
  {
    id: 'cert-2',
    title: 'Full Stack Java & Enterprise Web Engineering',
    issuer: '[Institution / Training Program Name]',
    category: 'Technical Training',
    status: 'Placeholder — Update with real training details',
    isPlaceholder: true,
  },
  {
    id: 'cert-3',
    title: 'Applied Generative AI with Spring AI, LangChain4j, Gemini & Claude',
    issuer: 'Self-Directed Engineering & Architecture Labs',
    category: 'AI & Cloud Learning',
    status: 'Active Hands-On Practice (RAG, Tool Calling, MCP, pgvector)',
    isPlaceholder: false,
  },
];

export const featuredRepositories: FeaturedRepo[] = [
  {
    name: 'enterprise-ai-knowledge-assistant',
    description:
      'Reference repository slot for a Spring Boot + Spring AI + pgvector RAG knowledge assistant with document ingestion and source citations.',
    technologies: ['Java', 'Spring Boot', 'Spring AI', 'pgvector', 'React'],
    focus: 'RAG & Citation Pipeline',
    url: '',
    isPlaceholder: true,
  },
  {
    name: 'spring-boot-llm-gateway',
    description:
      'Reference repository slot for a multi-provider Gemini & Claude gateway featuring rate limiting, prompt templates, and structured tool calling.',
    technologies: ['Java', 'Spring Boot', 'Gemini API', 'Claude API', 'Redis'],
    focus: 'LLM Orchestration & Guardrails',
    url: '',
    isPlaceholder: true,
  },
  {
    name: 'genai-fullstack-portfolio',
    description:
      'This developer portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and accessible SVG architecture diagrams.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    focus: 'Frontend Architecture & UI Craft',
    url: '',
    isPlaceholder: true,
  },
];
