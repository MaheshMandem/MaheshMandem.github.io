/**
 * REFERENCE SERVERLESS PROXY EXAMPLE (OPTIONAL)
 * ---------------------------------------------
 * Deploy this behind a serverless function (e.g. Cloudflare Worker / Vercel Edge / AWS Lambda)
 * if you want live Gemini or Claude responses in PortfolioAssistant without exposing API keys
 * in frontend code. Never commit real API keys to this repository.
 */

interface RequestPayload {
  question?: unknown;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

export async function handleAssistantRequest(
  req: Request,
  env: { GEMINI_API_KEY?: string; VERIFIED_PORTFOLIO_CONTEXT: string }
): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const clientIp = req.headers.get('cf-connecting-ip') ?? 'unknown';
  if (isRateLimited(clientIp)) {
    return new Response(JSON.stringify({ error: 'Rate limit exceeded. Try again shortly.' }), {
      status: 429,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: RequestPayload;
  try {
    body = (await req.json()) as RequestPayload;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (typeof body.question !== 'string' || body.question.trim().length < 2 || body.question.length > 300) {
    return new Response(JSON.stringify({ error: 'Question must be between 2 and 300 characters.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!env.GEMINI_API_KEY) {
    return new Response(JSON.stringify({ error: 'Provider key is not configured on server.' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: `Answer ONLY using the verified portfolio data below. Never invent experience, certifications, or metrics.\n\n${env.VERIFIED_PORTFOLIO_CONTEXT}`,
              },
            ],
          },
          contents: [{ role: 'user', parts: [{ text: body.question.trim() }] }],
          generationConfig: { maxOutputTokens: 280, temperature: 0.2 },
        }),
      }
    );

    if (!geminiRes.ok) {
      return new Response(JSON.stringify({ error: 'Upstream LLM provider error.' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const json = (await geminiRes.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const answer =
      json.candidates?.[0]?.content?.parts?.[0]?.text ??
      'Unable to generate a grounded response.';

    return new Response(JSON.stringify({ answer }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Unexpected proxy failure.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
