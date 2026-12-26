import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  GitBranch,
  Github,
  Loader2,
  Star,
} from 'lucide-react';
import {
  featuredRepositories,
  profileConfig,
} from '../../data/portfolioData';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TechBadge } from '../ui/TechBadge';

interface GithubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  fork: boolean;
}

interface GithubApiProfile {
  login: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

export function GithubSection() {
  const username = profileConfig.githubUsername.trim();
  const [liveRepos, setLiveRepos] = useState<GithubApiRepo[] | null>(null);
  const [liveProfile, setLiveProfile] = useState<GithubApiProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) return;
    let cancelled = false;

    const loadGithub = async () => {
      setLoading(true);
      setError(null);
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error('Unable to fetch public GitHub repositories right now.');
        }

        const profileJson = (await profileRes.json()) as GithubApiProfile;
        const reposJson = (await reposRes.json()) as GithubApiRepo[];

        if (!cancelled) {
          setLiveProfile(profileJson);
          setLiveRepos(reposJson.filter((r) => !r.fork).slice(0, 6));
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to connect to GitHub API.'
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadGithub();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return (
    <section
      id="github"
      className="border-t border-slate-800/70 bg-canvas-900/35 py-16 sm:py-24"
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="GITHUB & TECHNICAL ACTIVITY"
          title="Open-Source Repositories & Reference Implementations"
          description="Curated repository showcase with optional live GitHub REST API synchronization once your GitHub username is set in src/data/portfolioData.ts."
          rightSlot={
            <a
              href={liveProfile?.html_url ?? profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-canvas-850 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-electric-400/60"
            >
              <Github className="h-4 w-4 text-electric-400" aria-hidden="true" />
              {username ? `@${username}` : 'GitHub Profile'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          }
        />

        {loading ? (
          <div className="glass-panel flex items-center gap-3 rounded-2xl p-6 font-mono text-sm text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin text-electric-400" />
            Syncing public repositories from GitHub API...
          </div>
        ) : null}

        {error ? (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 font-mono text-xs text-amber-200">
            {error} Showing curated repository slots instead.
          </div>
        ) : null}

        {liveRepos && liveRepos.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {liveRepos.map((repo, idx) => (
              <MotionReveal key={repo.id} delay={idx * 0.04}>
                <article className="glass-panel glass-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-electric-400">
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        Public Repo
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                        <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {repo.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {repo.description ??
                        'Repository description not provided on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.language ? (
                        <TechBadge tone="blue">{repo.language}</TechBadge>
                      ) : null}
                      {repo.topics?.slice(0, 2).map((topic) => (
                        <TechBadge key={topic} tone="neutral">
                          {topic}
                        </TechBadge>
                      ))}
                    </div>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1 font-mono text-xs text-electric-400 hover:underline"
                    >
                      View
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredRepositories.map((repo, idx) => (
              <MotionReveal key={repo.name} delay={idx * 0.04}>
                <article className="glass-panel glass-card-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-electric-400">
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        {repo.focus}
                      </span>
                      {repo.isPlaceholder ? (
                        <TechBadge tone="amber">Slot</TechBadge>
                      ) : null}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {repo.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {repo.technologies.map((tech) => (
                        <TechBadge key={tech} tone="neutral">
                          {tech}
                        </TechBadge>
                      ))}
                    </div>
                    {repo.url ? (
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring mt-4 inline-flex items-center gap-1 font-mono text-xs text-electric-400 hover:underline"
                      >
                        Open Repository
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="mt-4 font-mono text-[11px] text-slate-500">
                        Set <code className="text-slate-300">githubUsername</code>{' '}
                        in <code className="text-slate-300">portfolioData.ts</code>{' '}
                        to auto-load your public repos.
                      </p>
                    )}
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}

        {liveProfile ? (
          <div className="mt-6 flex flex-wrap items-center gap-6 rounded-xl border border-slate-800 bg-canvas-950/75 px-5 py-3 font-mono text-xs text-slate-300">
            <span>GitHub User: @{liveProfile.login}</span>
            <span>Public Repositories: {liveProfile.public_repos}</span>
            <span>Followers: {liveProfile.followers}</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
