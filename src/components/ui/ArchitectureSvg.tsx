import type { DiagramId } from '../../types/portfolio';

interface DiagramNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  tone: 'blue' | 'violet' | 'slate' | 'emerald';
}

interface DiagramEdge {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label?: string;
}

interface DiagramBlueprint {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const toneStyles: Record<
  DiagramNode['tone'],
  { fill: string; stroke: string; badge: string; text: string }
> = {
  blue: {
    fill: '#0F1B33',
    stroke: '#3B82F6',
    badge: '#1D4ED8',
    text: '#BFDBFE',
  },
  violet: {
    fill: '#191433',
    stroke: '#8B5CF6',
    badge: '#6D28D9',
    text: '#DDD6FE',
  },
  slate: {
    fill: '#101827',
    stroke: '#475569',
    badge: '#334155',
    text: '#CBD5E1',
  },
  emerald: {
    fill: '#0D2322',
    stroke: '#10B981',
    badge: '#047857',
    text: '#A7F3D0',
  },
};

const diagramRegistry: Record<DiagramId, DiagramBlueprint> = {
  'fullstack-flow': {
    caption: 'Stateless Full-Stack Request & Caching Flow',
    nodes: [
      { id: 'ui', x: 24, y: 92, w: 150, h: 84, title: 'Angular / React UI', subtitle: 'TypeScript + Tailwind', tone: 'blue' },
      { id: 'gw', x: 224, y: 92, w: 164, h: 84, title: 'Spring Boot API', subtitle: 'REST / SSE + Security', tone: 'blue' },
      { id: 'cache', x: 444, y: 34, w: 140, h: 72, title: 'Redis Cache', subtitle: 'Sessions & Rate Limit', tone: 'emerald' },
      { id: 'db', x: 444, y: 158, w: 140, h: 76, title: 'PostgreSQL', subtitle: 'JPA / Hibernate ACID', tone: 'slate' },
      { id: 'obs', x: 620, y: 92, w: 118, h: 84, title: 'Observability', subtitle: 'Actuator + Logs', tone: 'violet' },
    ],
    edges: [
      { fromX: 174, fromY: 134, toX: 224, toY: 134, label: 'HTTPS / JWT' },
      { fromX: 388, fromY: 114, toX: 444, toY: 70, label: 'Lookup' },
      { fromX: 388, fromY: 154, toX: 444, toY: 196, label: 'SQL' },
      { fromX: 584, fromY: 134, toX: 620, toY: 134 },
    ],
  },
  'springboot-arch': {
    caption: 'Clean Layered Spring Boot Architecture',
    nodes: [
      { id: 'sec', x: 24, y: 92, w: 132, h: 84, title: 'Security Filter', subtitle: 'JWT / CORS / RBAC', tone: 'emerald' },
      { id: 'ctrl', x: 190, y: 92, w: 136, h: 84, title: 'REST Controllers', subtitle: 'DTO Validation', tone: 'blue' },
      { id: 'svc', x: 360, y: 92, w: 142, h: 84, title: 'Domain Services', subtitle: '@Transactional Logic', tone: 'blue' },
      { id: 'repo', x: 538, y: 34, w: 196, h: 74, title: 'Spring Data JPA', subtitle: 'PostgreSQL / MySQL', tone: 'slate' },
      { id: 'ai', x: 538, y: 158, w: 196, h: 76, title: 'AI Client Adapters', subtitle: 'Spring AI / LangChain4j', tone: 'violet' },
    ],
    edges: [
      { fromX: 156, fromY: 134, toX: 190, toY: 134 },
      { fromX: 326, fromY: 134, toX: 360, toY: 134 },
      { fromX: 502, fromY: 114, toX: 538, toY: 72 },
      { fromX: 502, fromY: 154, toX: 538, toY: 196 },
    ],
  },
  'rag-pipeline': {
    caption: 'Two-Stage RAG Ingestion & Grounded Retrieval Flow',
    nodes: [
      { id: 'docs', x: 24, y: 36, w: 144, h: 74, title: 'PDF / Docs Input', subtitle: 'Chunking + Metadata', tone: 'slate' },
      { id: 'embed', x: 208, y: 36, w: 152, h: 74, title: 'Embedding Model', subtitle: 'Vector Generation', tone: 'violet' },
      { id: 'vec', x: 404, y: 92, w: 152, h: 86, title: 'pgvector / Chroma', subtitle: 'Top-K + ACL Filter', tone: 'emerald' },
      { id: 'query', x: 24, y: 162, w: 144, h: 74, title: 'User Query', subtitle: 'Spring Boot API', tone: 'blue' },
      { id: 'prompt', x: 208, y: 162, w: 152, h: 74, title: 'Prompt Assembler', subtitle: 'Context + Citations', tone: 'blue' },
      { id: 'llm', x: 594, y: 92, w: 142, h: 86, title: 'Gemini / Claude', subtitle: 'Grounded Answer', tone: 'violet' },
    ],
    edges: [
      { fromX: 168, fromY: 72, toX: 208, toY: 72 },
      { fromX: 360, fromY: 72, toX: 404, toY: 120, label: 'Upsert' },
      { fromX: 168, fromY: 198, toX: 208, toY: 198 },
      { fromX: 360, fromY: 198, toX: 404, toY: 152, label: 'Search' },
      { fromX: 556, fromY: 135, toX: 594, toY: 135, label: 'Cite' },
    ],
  },
  'llm-gateway': {
    caption: 'Secure Multi-Provider LLM Gateway Pattern',
    nodes: [
      { id: 'client', x: 24, y: 92, w: 140, h: 84, title: 'Frontend Client', subtitle: 'SSE Stream UI', tone: 'blue' },
      { id: 'guard', x: 204, y: 92, w: 156, h: 84, title: 'Spring AI Gateway', subtitle: 'Rate Limit & Auth', tone: 'emerald' },
      { id: 'router', x: 400, y: 92, w: 146, h: 84, title: 'Model Router', subtitle: 'Retry & Fallback', tone: 'blue' },
      { id: 'gemini', x: 586, y: 34, w: 150, h: 74, title: 'Gemini API', subtitle: 'Key in Backend Env', tone: 'violet' },
      { id: 'claude', x: 586, y: 158, w: 150, h: 76, title: 'Claude API', subtitle: 'Key in Backend Env', tone: 'violet' },
    ],
    edges: [
      { fromX: 164, fromY: 134, toX: 204, toY: 134, label: 'REST' },
      { fromX: 360, fromY: 134, toX: 400, toY: 134 },
      { fromX: 546, fromY: 114, toX: 586, toY: 72 },
      { fromX: 546, fromY: 154, toX: 586, toY: 196 },
    ],
  },
  'ai-agent': {
    caption: 'Bounded Tool-Calling & MCP Agent Loop',
    nodes: [
      { id: 'goal', x: 24, y: 92, w: 138, h: 84, title: 'Task Request', subtitle: 'Max Steps = N', tone: 'blue' },
      { id: 'planner', x: 200, y: 92, w: 152, h: 84, title: 'LLM Planner', subtitle: 'Selects Tool Schema', tone: 'violet' },
      { id: 'registry', x: 392, y: 34, w: 164, h: 74, title: 'Java Tool Registry', subtitle: 'RBAC + Validation', tone: 'emerald' },
      { id: 'mcp', x: 392, y: 158, w: 164, h: 76, title: 'MCP Server Tools', subtitle: 'Standardized Context', tone: 'slate' },
      { id: 'verify', x: 594, y: 92, w: 142, h: 84, title: 'Verified Output', subtitle: 'Audit Trace Logged', tone: 'blue' },
    ],
    edges: [
      { fromX: 162, fromY: 134, toX: 200, toY: 134 },
      { fromX: 352, fromY: 114, toX: 392, toY: 72 },
      { fromX: 352, fromY: 154, toX: 392, toY: 196 },
      { fromX: 556, fromY: 114, toX: 594, toY: 134 },
      { fromX: 556, fromY: 168, toX: 594, toY: 144 },
    ],
  },
  'docker-cloud': {
    caption: 'Containerized CI/CD & AWS Cloud Topology',
    nodes: [
      { id: 'gh', x: 24, y: 92, w: 136, h: 84, title: 'GitHub Actions', subtitle: 'Test & Docker Build', tone: 'slate' },
      { id: 'nginx', x: 198, y: 92, w: 144, h: 84, title: 'Nginx Proxy', subtitle: 'TLS + Static / SSE', tone: 'emerald' },
      { id: 'ecs', x: 382, y: 92, w: 156, h: 84, title: 'Spring Boot Pod', subtitle: 'AWS Container Host', tone: 'blue' },
      { id: 'rds', x: 578, y: 34, w: 158, h: 74, title: 'AWS RDS pgvector', subtitle: 'Relational + Vectors', tone: 'violet' },
      { id: 'redis', x: 578, y: 158, w: 158, h: 76, title: 'Managed Redis', subtitle: 'Cache & Rate Limits', tone: 'slate' },
    ],
    edges: [
      { fromX: 160, fromY: 134, toX: 198, toY: 134, label: 'Deploy' },
      { fromX: 342, fromY: 134, toX: 382, toY: 134, label: 'Proxy' },
      { fromX: 538, fromY: 114, toX: 578, toY: 72 },
      { fromX: 538, fromY: 154, toX: 578, toY: 196 },
    ],
  },
  'project-rag': {
    caption: 'Enterprise AI Knowledge Assistant — Data & Citation Flow',
    nodes: [
      { id: 'ui', x: 24, y: 92, w: 142, h: 84, title: 'React / Angular', subtitle: 'Upload & Cited Chat', tone: 'blue' },
      { id: 'api', x: 204, y: 92, w: 158, h: 84, title: 'Spring Boot + AI', subtitle: 'PDFBox + Auth + SSE', tone: 'blue' },
      { id: 'pgv', x: 404, y: 34, w: 154, h: 74, title: 'pgvector / Chroma', subtitle: 'Chunk Embeddings', tone: 'emerald' },
      { id: 'hist', x: 404, y: 158, w: 154, h: 76, title: 'PostgreSQL / Redis', subtitle: 'Chat History & Meta', tone: 'slate' },
      { id: 'llm', x: 594, y: 92, w: 142, h: 84, title: 'Gemini / Claude', subtitle: 'Cited Responses', tone: 'violet' },
    ],
    edges: [
      { fromX: 166, fromY: 134, toX: 204, toY: 134 },
      { fromX: 362, fromY: 114, toX: 404, toY: 72 },
      { fromX: 362, fromY: 154, toX: 404, toY: 196 },
      { fromX: 558, fromY: 114, toX: 594, toY: 134 },
    ],
  },
  'project-support': {
    caption: 'AI Customer Support Platform — Triage & Handover Flow',
    nodes: [
      { id: 'portal', x: 24, y: 92, w: 142, h: 84, title: 'Customer Chat', subtitle: 'Angular / React UI', tone: 'blue' },
      { id: 'spring', x: 204, y: 92, w: 158, h: 84, title: 'Spring Boot Triage', subtitle: 'Intent & Confidence', tone: 'blue' },
      { id: 'llm', x: 404, y: 34, w: 154, h: 74, title: 'Gemini / Claude', subtitle: 'Classify & Draft', tone: 'violet' },
      { id: 'db', x: 404, y: 158, w: 154, h: 76, title: 'JPA Ticket Store', subtitle: 'SLA & Audit Trail', tone: 'slate' },
      { id: 'human', x: 594, y: 92, w: 142, h: 84, title: 'Human Handover', subtitle: 'Agent Summary Desk', tone: 'emerald' },
    ],
    edges: [
      { fromX: 166, fromY: 134, toX: 204, toY: 134 },
      { fromX: 362, fromY: 114, toX: 404, toY: 72 },
      { fromX: 362, fromY: 154, toX: 404, toY: 196 },
      { fromX: 558, fromY: 114, toX: 594, toY: 134, label: 'Escalate' },
    ],
  },
  'project-dev-assistant': {
    caption: 'AI Developer Assistant — Tool Calling & Code Search',
    nodes: [
      { id: 'ide', x: 24, y: 92, w: 142, h: 84, title: 'Dev Workspace', subtitle: 'React + TypeScript', tone: 'blue' },
      { id: 'orch', x: 204, y: 92, w: 158, h: 84, title: 'LangChain4j / AI', subtitle: 'Memory & Step Cap', tone: 'violet' },
      { id: 'tools', x: 404, y: 34, w: 154, h: 74, title: 'MCP / Tool Calls', subtitle: 'GitHub & AST Read', tone: 'emerald' },
      { id: 'vec', x: 404, y: 158, w: 154, h: 76, title: 'Code Vector Index', subtitle: 'Docs & Symbol Chunks', tone: 'slate' },
      { id: 'model', x: 594, y: 92, w: 142, h: 84, title: 'Claude / Gemini', subtitle: 'Code Explanation', tone: 'violet' },
    ],
    edges: [
      { fromX: 166, fromY: 134, toX: 204, toY: 134 },
      { fromX: 362, fromY: 114, toX: 404, toY: 72 },
      { fromX: 362, fromY: 154, toX: 404, toY: 196 },
      { fromX: 558, fromY: 114, toX: 594, toY: 134 },
    ],
  },
  'project-analytics': {
    caption: 'Enterprise AI Analytics — Safe Query & Insight Pipeline',
    nodes: [
      { id: 'dash', x: 24, y: 92, w: 142, h: 84, title: 'Analytics UI', subtitle: 'Charts & NL Prompt', tone: 'blue' },
      { id: 'sec', x: 204, y: 92, w: 158, h: 84, title: 'Spring RBAC API', subtitle: 'Query Allow-List', tone: 'emerald' },
      { id: 'sql', x: 404, y: 34, w: 154, h: 74, title: 'Read-Only Views', subtitle: 'PostgreSQL / MySQL', tone: 'slate' },
      { id: 'cache', x: 404, y: 158, w: 154, h: 76, title: 'Redis Aggregates', subtitle: 'Fast KPI Snapshots', tone: 'slate' },
      { id: 'rpt', x: 594, y: 92, w: 142, h: 84, title: 'LLM Synthesizer', subtitle: 'Executive Summary', tone: 'violet' },
    ],
    edges: [
      { fromX: 166, fromY: 134, toX: 204, toY: 134 },
      { fromX: 362, fromY: 114, toX: 404, toY: 72 },
      { fromX: 362, fromY: 154, toX: 404, toY: 196 },
      { fromX: 558, fromY: 114, toX: 594, toY: 134 },
    ],
  },
  'project-finopsx': {
    caption: 'FinOpsX — Idempotent Spring Boot 3 & Kafka Payment Flow',
    nodes: [
      { id: 'client', x: 24, y: 92, w: 142, h: 84, title: 'Payment Client', subtitle: 'Idempotency-Key', tone: 'blue' },
      { id: 'sec', x: 204, y: 92, w: 158, h: 84, title: 'Spring Security API', subtitle: 'State Machine + Lock', tone: 'blue' },
      { id: 'pg', x: 404, y: 34, w: 154, h: 74, title: 'PostgreSQL', subtitle: 'ACID & Optimistic Lock', tone: 'slate' },
      { id: 'redis', x: 404, y: 158, w: 154, h: 76, title: 'Redis Cache', subtitle: 'Fast Payment Lookup', tone: 'emerald' },
      { id: 'kafka', x: 594, y: 92, w: 142, h: 84, title: 'Apache Kafka', subtitle: 'Post-Commit Events', tone: 'violet' },
    ],
    edges: [
      { fromX: 166, fromY: 134, toX: 204, toY: 134, label: 'REST' },
      { fromX: 362, fromY: 114, toX: 404, toY: 72 },
      { fromX: 362, fromY: 154, toX: 404, toY: 196 },
      { fromX: 558, fromY: 72, toX: 594, toY: 120, label: 'Commit' },
    ],
  },
  'project-igtb': {
    caption: 'Corporate Transaction Banking Architecture (GCC & India)',
    nodes: [
      { id: 'ng', x: 24, y: 92, w: 142, h: 84, title: 'Angular Dashboards', subtitle: 'Checker / Authorizer', tone: 'blue' },
      { id: 'cf', x: 204, y: 92, w: 158, h: 84, title: 'Spring Boot & Sec', subtitle: 'Cloudflare + RBAC', tone: 'emerald' },
      { id: 'pay', x: 404, y: 34, w: 154, h: 74, title: 'Payment Rails', subtitle: 'AANI / SADAD / EGY', tone: 'violet' },
      { id: 'ora', x: 404, y: 158, w: 154, h: 76, title: 'Oracle / PostgreSQL', subtitle: 'Audit & Statements', tone: 'slate' },
      { id: 'fms', x: 594, y: 92, w: 142, h: 84, title: 'SAS FMS & Rules', subtitle: 'KSA / RBI Compliance', tone: 'blue' },
    ],
    edges: [
      { fromX: 166, fromY: 134, toX: 204, toY: 134, label: 'HTTPS' },
      { fromX: 362, fromY: 114, toX: 404, toY: 72 },
      { fromX: 362, fromY: 154, toX: 404, toY: 196 },
      { fromX: 558, fromY: 114, toX: 594, toY: 134 },
    ],
  },
};

interface ArchitectureSvgProps {
  diagramId: DiagramId;
  className?: string;
}

export function ArchitectureSvg({ diagramId, className = '' }: ArchitectureSvgProps) {
  const blueprint = diagramRegistry[diagramId];

  return (
    <div
      className={`rounded-xl border border-slate-800/90 bg-canvas-950/90 p-3 sm:p-4 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between border-b border-slate-800/70 pb-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
          {blueprint.caption}
        </span>
        <span className="font-mono text-[10px] text-electric-400">
          SYSTEM TOPOLOGY
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 760 264"
          role="img"
          aria-label={blueprint.caption}
          className="h-auto w-full min-w-[540px] select-none sm:min-w-0"
        >
        <defs>
          <marker
            id={`arrow-${diagramId}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
          <pattern
            id={`dots-${diagramId}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="rgba(148,163,184,0.12)" />
          </pattern>
        </defs>

        <rect width="760" height="264" rx="8" fill={`url(#dots-${diagramId})`} />

        {/* Connection lines */}
        {blueprint.edges.map((edge, idx) => {
          const midX = (edge.fromX + edge.toX) / 2;
          const midY = (edge.fromY + edge.toY) / 2;
          return (
            <g key={idx}>
              <line
                x1={edge.fromX}
                y1={edge.fromY}
                x2={edge.toX}
                y2={edge.toY}
                stroke="#64748B"
                strokeWidth="1.75"
                strokeDasharray="4 3"
                markerEnd={`url(#arrow-${diagramId})`}
              />
              {edge.label ? (
                <g transform={`translate(${midX}, ${midY - 10})`}>
                  <rect
                    x="-26"
                    y="-9"
                    width="52"
                    height="16"
                    rx="4"
                    fill="#0B1120"
                    stroke="#334155"
                    strokeWidth="0.8"
                  />
                  <text
                    textAnchor="middle"
                    y="2"
                    fill="#94A3B8"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {edge.label}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}

        {/* Component nodes */}
        {blueprint.nodes.map((node) => {
          const style = toneStyles[node.tone];
          return (
            <g key={node.id}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="10"
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth="1.4"
              />
              <rect
                x={node.x + 10}
                y={node.y + 10}
                width="26"
                height="4"
                rx="2"
                fill={style.stroke}
              />
              <text
                x={node.x + 12}
                y={node.y + 36}
                fill="#F8FAFC"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="Space Grotesk, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 12}
                y={node.y + 56}
                fill={style.text}
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.subtitle}
              </text>
            </g>
          );
        })}
        </svg>
      </div>
    </div>
  );
}
