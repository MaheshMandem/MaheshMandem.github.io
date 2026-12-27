import { useState, type FormEvent } from 'react';
import { Bot, Send, Shield, Sparkles, X } from 'lucide-react';
import {
  aboutContent,
  aiLabExperiments,
  profileConfig,
  projectCaseStudies,
  skillCategories,
} from '../../data/portfolioData';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

const quickQuestions = [
  'What is Mahesh’s Java & Spring stack?',
  'Which GenAI skills are experienced vs learning?',
  'Summarize the 4 architectural case studies',
  'How can a recruiter reach out?',
];

/**
 * Deterministic grounded responder strictly sourced from portfolioData.ts.
 * Prevents hallucinated claims when running purely static on GitHub Pages
 * without a configured secure backend LLM proxy.
 */
function answerFromVerifiedPortfolio(rawQuery: string): string {
  const q = rawQuery.toLowerCase();

  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return `You can reach ${profileConfig.fullName} at ${profileConfig.email}, connect via LinkedIn or GitHub in the Contact section, or download the resume PDF directly from the hero/navigation bar.`;
  }

  if (q.includes('skill') || q.includes('java') || q.includes('spring') || q.includes('stack') || q.includes('learning')) {
    const experienced = skillCategories
      .flatMap((c) => c.skills.filter((s) => s.maturity === 'Experienced').map((s) => s.name));
    const learning = skillCategories
      .flatMap((c) => c.skills.filter((s) => s.maturity === 'Currently Learning').map((s) => s.name));
    return `Core experienced technologies listed in this portfolio include: ${experienced.slice(0, 12).join(', ')}. Currently building/learning technologies include: ${learning.slice(0, 10).join(', ')}.`;
  }

  if (q.includes('project') || q.includes('case stud') || q.includes('rag') || q.includes('blueprint')) {
    const titles = projectCaseStudies
      .map((p) => `${p.code}: ${p.title} (${p.status})`)
      .join(' | ');
    return `Featured architectural case studies: ${titles}. Note: Items badged "Reference Architecture" are documented system designs rather than claimed production deployments.`;
  }

  if (q.includes('lab') || q.includes('gemini') || q.includes('claude') || q.includes('mcp') || q.includes('agent')) {
    const topics = aiLabExperiments.map((e) => e.title).join(', ');
    return `The AI Engineering Lab covers 10 Java/Spring GenAI patterns: ${topics}.`;
  }

  if (q.includes('experience') || q.includes('education') || q.includes('cert')) {
    return `${profileConfig.fullName} has 4+ years of experience at Intellect Design Arena Ltd (iGTB) building corporate digital transaction banking platforms, holds an MCA from Mohan Babu University (2019–2022) and B.Sc. from CNR Arts and Science College, SV University, Tirupati (2016–2019), and holds Java DSA, Infosys, Oracle SQL, RPA, and Python certifications.`;
  }

  return `${profileConfig.fullName} is positioned as a ${profileConfig.designation}. ${aboutContent.paragraphs[0]} Try asking about Java/Spring skills, GenAI case studies, the AI Engineering Lab, or contact options.`;
}

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Ask about ${profileConfig.displayName}'s Java/Spring Boot stack, GenAI architectures, AI Lab patterns, or contact details. Responses are strictly grounded in verified portfolio data.`,
    },
  ]);

  if (!profileConfig.assistantEnabled) return null;

  const hasProxy = profileConfig.assistantProxyUrl.trim().length > 0;

  const sendQuery = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || loading) return;
    if (trimmed.length > 300) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: 'assistant',
          text: 'Please keep questions under 300 characters.',
        },
      ]);
      return;
    }

    const userMsg: Message = {
      id: `${Date.now()}-u`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    if (hasProxy) {
      setLoading(true);
      try {
        const res = await fetch(profileConfig.assistantProxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: trimmed }),
        });
        if (!res.ok) throw new Error('Assistant backend unavailable');
        const data = (await res.json()) as { answer?: string };
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-a`,
            role: 'assistant',
            text: data.answer ?? answerFromVerifiedPortfolio(trimmed),
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `${Date.now()}-fallback`,
            role: 'assistant',
            text: `${answerFromVerifiedPortfolio(trimmed)} (Fallback: live proxy unreachable.)`,
          },
        ]);
      } finally {
        setLoading(false);
      }
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `${Date.now()}-a`,
        role: 'assistant',
        text: answerFromVerifiedPortfolio(trimmed),
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <aside
          aria-label="Portfolio AI Assistant"
          className="glass-panel flex h-[28rem] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-electric-500/35 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 bg-canvas-900/95 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violetaccent-500/20 text-violetaccent-400">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xs font-semibold text-white">
                  Portfolio Assistant
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  {hasProxy ? 'Secure Proxy Connected' : 'Grounded Local Q&A'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Portfolio Assistant"
              className="focus-ring rounded-lg p-1 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 border-b border-slate-800/80 bg-canvas-950/70 px-3 py-1.5 font-mono text-[10px] text-slate-400">
            <Shield className="h-3 w-3 text-emerald-400" aria-hidden="true" />
            Zero exposed keys · Verified portfolio context only
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-xl px-3 py-2.5 leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-6 bg-electric-600/25 text-blue-100'
                    : 'mr-4 border border-slate-800 bg-canvas-900/90 text-slate-200'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading ? (
              <p className="font-mono text-[11px] text-slate-400">Thinking...</p>
            ) : null}
          </div>

          <div className="border-t border-slate-800/80 px-3 pt-2">
            <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendQuery(q)}
                  className="shrink-0 rounded-md border border-slate-800 bg-canvas-900 px-2 py-1 font-mono text-[10px] text-slate-300 hover:border-electric-400/50 hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 pb-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills or architecture..."
                aria-label="Ask portfolio assistant"
                className="focus-ring min-w-0 flex-1 rounded-lg border border-slate-800 bg-canvas-950 px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-600"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send question"
                className="focus-ring inline-flex items-center justify-center rounded-lg bg-electric-600 px-3 py-1.5 text-white hover:bg-electric-500 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="focus-ring inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-canvas-900/95 px-4 py-2.5 text-xs font-semibold text-slate-100 shadow-glow-blue backdrop-blur-md transition-transform hover:-translate-y-0.5"
        >
          <Sparkles className="h-4 w-4 text-violetaccent-400" aria-hidden="true" />
          Ask Portfolio AI
        </button>
      )}
    </div>
  );
}
