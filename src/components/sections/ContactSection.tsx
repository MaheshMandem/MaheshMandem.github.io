import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profileConfig } from '../../data/portfolioData';
import { triggerResumeDownload } from '../../utils/resumePdf';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | 'mailto';
    text: string;
  } | null>(null);

  const hasRemoteEndpoint = profileConfig.contactFormEndpoint.trim().length > 0;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject or role inquiry.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please enter a message of at least 15 characters.';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nReply-To: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${profileConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (hasRemoteEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(profileConfig.contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Submission failed with HTTP ${res.status}`);
        }
        setSubmitStatus({
          type: 'success',
          text: 'Your message was submitted successfully through the configured form endpoint.',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        setSubmitStatus({
          type: 'error',
          text:
            err instanceof Error
              ? `${err.message}. You can still send via your email client below.`
              : 'Could not reach form endpoint. Please use direct email.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest static-site fallback: open pre-filled email client rather than faking a background send
    window.location.href = buildMailtoHref();
    setSubmitStatus({
      type: 'mailto',
      text: 'Opened your default email client with a pre-filled draft. If your browser does not have a mail handler configured, use "Copy Inquiry Draft" or copy the email address on the left.',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  const handleCopyDraft = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    const formatted = `To: ${profileConfig.email}\nSubject: ${form.subject.trim()}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  return (
    <section id="contact" className="border-t border-slate-800/70 py-16 sm:py-24">
      <div className="section-container">
        <SectionHeader
          eyebrow="CONTACT"
          title="Let's Discuss Enterprise Java & GenAI Roles"
          description="Reach out for Full Stack Java Developer, Spring Boot, or Generative AI engineering opportunities. Includes direct links, resume download, and a validated inquiry workflow."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels Card */}
          <MotionReveal className="lg:col-span-5">
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Prefer direct outreach? Copy my email, connect on LinkedIn or
                  GitHub, or download my resume PDF directly.
                </p>

                <div className="mt-6 space-y-3">
                  {/* Email Row */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-canvas-950/80 p-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-electric-400">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          Email
                        </p>
                        <a
                          href={`mailto:${profileConfig.email}`}
                          className="focus-ring block truncate text-sm font-medium text-slate-100 hover:text-electric-400"
                        >
                          {profileConfig.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="focus-ring inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-canvas-850 px-2.5 py-1.5 font-mono text-xs text-slate-300 hover:text-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={profileConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex items-center justify-between rounded-xl border border-slate-800 bg-canvas-950/80 p-3.5 transition-colors hover:border-electric-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-electric-400">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          LinkedIn
                        </p>
                        <p className="text-sm font-medium text-slate-100">
                          Connect on LinkedIn
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>

                  {/* GitHub */}
                  <a
                    href={profileConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex items-center justify-between rounded-xl border border-slate-800 bg-canvas-950/80 p-3.5 transition-colors hover:border-electric-400/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violetaccent-400">
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          GitHub
                        </p>
                        <p className="text-sm font-medium text-slate-100">
                          Inspect Repositories
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <button
                  type="button"
                  onClick={triggerResumeDownload}
                  className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-canvas-850 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-electric-400/60 hover:bg-canvas-800"
                >
                  <Download className="h-4 w-4 text-electric-400" aria-hidden="true" />
                  Download Resume (PDF)
                </button>
              </div>
            </div>
          </MotionReveal>

          {/* Validated Contact Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-white">
                  Send an Inquiry
                </h3>
                <span className="rounded-md border border-slate-800 bg-canvas-950 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                  {hasRemoteEndpoint
                    ? 'HTTPS Form Endpoint Connected'
                    : 'Direct Email Draft Mode'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Full Name <span className="text-electric-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Recruiter or Engineering Lead"
                    aria-invalid={Boolean(errors.name)}
                    className="focus-ring w-full rounded-xl border border-slate-800 bg-canvas-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600"
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Email Address <span className="text-electric-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="focus-ring w-full rounded-xl border border-slate-800 bg-canvas-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600"
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  Subject / Opportunity <span className="text-electric-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="GenAI Full Stack Java Developer Role / Technical Discussion"
                  aria-invalid={Boolean(errors.subject)}
                  className="focus-ring w-full rounded-xl border border-slate-800 bg-canvas-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600"
                />
                {errors.subject ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                ) : null}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
                >
                  Message <span className="text-electric-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share role details, team stack, or architecture collaboration topics..."
                  aria-invalid={Boolean(errors.message)}
                  className="focus-ring w-full rounded-xl border border-slate-800 bg-canvas-950/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600"
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                ) : null}
              </div>

              {submitStatus ? (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    submitStatus.type === 'error'
                      ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                      : submitStatus.type === 'success'
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                        : 'border-blue-500/35 bg-blue-500/10 text-blue-100'
                  }`}
                >
                  {submitStatus.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <p>{submitStatus.text}</p>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-600 to-violetaccent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow-blue transition-opacity hover:opacity-95 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {hasRemoteEndpoint
                        ? 'Send Message'
                        : 'Open Pre-Filled Email Draft'}
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-canvas-900 px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-slate-500"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Draft Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-electric-400" />
                      Copy Inquiry Draft
                    </>
                  )}
                </button>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
