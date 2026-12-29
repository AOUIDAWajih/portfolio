"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { gsap, useGSAP, isReducedMotion } from "@/lib/gsap";
import { usePauseOffscreenAnimation } from "@/lib/usePauseOffscreenAnimation";
import { observeNearViewport } from "@/lib/observeNearViewport";
import { useLang } from "@/lib/i18n";
import { personal } from "@/lib/data";
import { Star, GitFork, ExternalLink, Copy, Check, Clock } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import WavingOctocat from "@/components/ui/WavingOctocat";
import GitHubContributionCalendar from "@/components/ui/GitHubContributionCalendar";

/**
 * =========================================================================
 * ARCTIC MINIMAL DESIGN SYSTEM (GitHub Section Edition)
 * Inspired by icy landscapes, frozen glass, soft winter light & Scandinavian minimalism.
 *
 * Color System:
 * - Primary Background:   #F4F8FA (Pristine Arctic White)
 * - Secondary Background: #EAF1F5 (Glacial Frost Soft Gray-Blue)
 * - Card Background:      #FFFFFF / rgba(255,255,255,0.92) Frosted Glass
 * - Primary Accent:       #83B9D0 (Glacial Ice Blue)
 * - Secondary Accent:     #B9DCEB (Soft Winter Frost Blue)
 * - Deep Navy Text:       #172B3A (Deep Arctic Fjord Navy)
 * - Secondary Text:       #647887 (Cool Arctic Slate)
 * - Border:               #DCE7ED (Translucent Ice Crystal Border)
 * - Subtle Highlight:     #DDF3FA (Morning Ice Glaze)
 * =========================================================================
 */

interface GitHubRepo {
  name: string;
  description: string;
  descriptionFr: string;
  stars: number;
  forks: number;
  language: string;
}

interface LanguageShare {
  name: string;
  percentage: number;
  color: string;
}

interface LatestCommit {
  repo: string;
  message: string;
  timeAgo: string;
  url: string;
}

/** The four latest complete projects, newest first. GitHub only refreshes their stars, forks and language. */
const featuredRepos: GitHubRepo[] = [
  {
    name: "industrial-vision-ai",
    description: "AI visual inspection of metal parts: defects located, measured and explained (PatchCore, FastAPI, React)",
    descriptionFr: "Contrôle visuel de pièces métalliques par IA : défauts localisés, mesurés et expliqués (PatchCore, FastAPI, React)",
    stars: 0,
    forks: 0,
    language: "Python",
  },
  {
    name: "docmind",
    description: "Document Q&A that cites its sources and refuses to guess (RAG, pgvector, FastAPI, Next.js)",
    descriptionFr: "Questions-réponses sur documents, avec sources citées et refus d'inventer (RAG, pgvector, FastAPI, Next.js)",
    stars: 0,
    forks: 0,
    language: "JavaScript",
  },
  {
    name: "vision-ai-analyzer",
    description: "Computer vision in the browser: YOLOv8n detection, segmentation and classification (ONNX, WebGPU)",
    descriptionFr: "Vision par ordinateur dans le navigateur : détection YOLOv8n, segmentation et classification (ONNX, WebGPU)",
    stars: 0,
    forks: 0,
    language: "TypeScript",
  },
  {
    name: "aiflow",
    description: "AI platform for customer support: cited answers, ticket classification, human approval (RAG, MLOps)",
    descriptionFr: "Plateforme IA pour le support client : réponses sourcées, classement des tickets, validation humaine (RAG, MLOps)",
    stars: 0,
    forks: 0,
    language: "Python",
  },
];

const langColors: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  React: "#61dafb",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "C++": "#f34b7d",
  Batchfile: "#83B9D0",
  Shell: "#89e051",
  Other: "#647887",
};

const defaultLanguages: LanguageShare[] = [
  { name: "Jupyter Notebook", percentage: 70, color: "#DA5B0B" },
  { name: "Python", percentage: 25, color: "#3572A5" },
  { name: "TypeScript", percentage: 5, color: "#3178c6" },
];

function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 1000));

  if (diffInSeconds < 60) return "just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) return `${diffInDays}d ago`;
  const diffInMonths = Math.floor(diffInDays / 30);
  return `${diffInMonths}mo ago`;
}

export default function GitHubActivity() {
  const { t } = useLang();
  const sectionRef = useRef<HTMLDivElement>(null);
  usePauseOffscreenAnimation(sectionRef);
  const [repos, setRepos] = useState<GitHubRepo[]>(featuredRepos);
  const [languages, setLanguages] = useState<LanguageShare[]>(defaultLanguages);
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const [latestCommit, setLatestCommit] = useState<LatestCommit | null>({
    repo: "agentic-ai-rag",
    message: "Multi-agent RAG system",
    timeAgo: "recently",
    url: `${personal.github}/agentic-ai-rag`,
  });
  const [stats, setStats] = useState({
    reposCount: 9,
    followers: 0,
    starsCount: 0,
    contributionsCount: 0,
    isLive: false,
  });

  const handleTotalChange = useCallback((total: number) => {
    setStats((prev) => ({ ...prev, contributionsCount: total }));
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const controller = new AbortController();
    let hasFetched = false;

    const loadLiveGitHub = () => {
      if (hasFetched) return;
      hasFetched = true;

      // 1. Fetch user public profile
      fetch(`https://api.github.com/users/${personal.githubUsername}`, {
        signal: controller.signal,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((userData) => {
          if (!userData) return;
          setStats((prev) => ({
            ...prev,
            reposCount: userData.public_repos || prev.reposCount,
            followers: userData.followers || prev.followers,
            isLive: true,
          }));
        })
        .catch(() => {});

      // 2. Fetch public repos & compute language stats
      fetch(
        `https://api.github.com/users/${personal.githubUsername}/repos?sort=updated&per_page=30`,
        { signal: controller.signal }
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((repoList) => {
          if (!Array.isArray(repoList) || repoList.length === 0) return;
          const totalStars = repoList.reduce(
            (acc: number, r: { stargazers_count?: number }) =>
              acc + (r.stargazers_count || 0),
            0
          );
          setRepos(
            featuredRepos.map((repo) => {
              const live = repoList.find((r: { name: string }) => r.name === repo.name);
              if (!live) return repo;
              return {
                ...repo,
                stars: live.stargazers_count || 0,
                forks: live.forks_count || 0,
                language: live.language || repo.language,
              };
            })
          );
          setStats((prev) => ({
            ...prev,
            starsCount: totalStars > 0 ? totalStars : prev.starsCount,
            isLive: true,
          }));

          // Compute language distribution
          const counts: Record<string, number> = {};
          let total = 0;
          repoList.forEach((r: { language?: string }) => {
            if (r.language) {
              counts[r.language] = (counts[r.language] || 0) + 1;
              total++;
            }
          });

          if (total > 0) {
            const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
            const topLangs = sorted.slice(0, 4);
            const remainder = sorted.slice(4).reduce((sum, item) => sum + item[1], 0);

            const breakdown: LanguageShare[] = topLangs.map(([lang, count]) => ({
              name: lang,
              percentage: Math.max(1, Math.round((count / total) * 100)),
              color: langColors[lang] || "#83B9D0",
            }));

            if (remainder > 0) {
              breakdown.push({
                name: "Others",
                percentage: Math.max(1, Math.round((remainder / total) * 100)),
                color: "#83B9D0",
              });
            }
            setLanguages(breakdown);
          }
        })
        .catch(() => {});

      // 3. Fetch latest commit / shipping activity
      fetch(`https://api.github.com/users/${personal.githubUsername}/events`, {
        signal: controller.signal,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((events) => {
          if (!Array.isArray(events) || events.length === 0) return;
          const push = events.find((e: { type?: string }) => e.type === "PushEvent") || events[0];
          if (push) {
            const repoRaw = push.repo?.name || `${personal.githubUsername}/agentic-ai-rag`;
            const repoClean = repoRaw.replace(/^[^/]+\//, "");
            const rawMsg =
              push.payload?.commits?.[0]?.message ||
              (push.type === "PushEvent"
                ? "Pushed new updates & commits"
                : "Updated repository activity");
            const firstLine = rawMsg.split("\n")[0].trim().slice(0, 60);

            setLatestCommit({
              repo: repoClean,
              message: firstLine,
              timeAgo: getRelativeTime(push.created_at || new Date().toISOString()),
              url: `https://github.com/${repoRaw}`,
            });
          }
        })
        .catch(() => {});
    };

    const stopObserving = observeNearViewport(el, loadLiveGitHub, "600px 0px");
    return () => {
      stopObserving();
      controller.abort();
    };
  }, []);

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(".gh-loader", {
        scale: 0.8,
        opacity: 0,
        duration: 0.45,
        ease: "back.out(1.7)",
        clearProps: "all",
      })
      .from(".gh-title-line-1", {
        x: -48,
        opacity: 0,
        duration: 0.6,
        ease: "expo.out",
        clearProps: "all",
      }, "-=0.35")
      .from(".gh-title-line-2", {
        y: -26,
        scale: 1.08,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.65,
        ease: "power3.out",
        clearProps: "all",
      }, "-=0.42")
      .from(".gh-profile-btn", {
        y: 15,
        opacity: 0,
        duration: 0.35,
        clearProps: "all",
      }, "-=0.3")
      .from(".gh-ticker", {
        y: 20,
        opacity: 0,
        duration: 0.4,
        clearProps: "all",
      }, "-=0.25")
      .from(".gh-chart-card", {
        y: 20,
        opacity: 0,
        duration: 0.45,
        clearProps: "all",
      }, "-=0.25")
      .from(".gh-stat-card", {
        y: 16,
        opacity: 0,
        stagger: 0.08,
        duration: 0.35,
        clearProps: "all",
      }, "-=0.3")
      .from(".gh-repo-card", {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.4,
        clearProps: "all",
      }, "-=0.25");
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="github"
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#F5F5F0] via-[#EFF4F6] via-15% via-[#EAF1F5] via-40% to-[#F4F8FA] text-[#172B3A] scroll-mt-24 pt-16 sm:pt-24 pb-28 md:pb-36 overflow-hidden"
    >
      {/* ========================================================
          AMBIENT ARCTIC LIGHTING & FROZEN CRYSTAL GEOMETRY
          Soft glacial blue orbs, winter light glow & minimal ice facets
          ======================================================== */}
      {/* Glacial Ice Glow Orbs */}
      <div className="absolute top-16 left-8 w-[520px] h-[520px] bg-[#83B9D0]/12 rounded-full blur-[140px] pointer-events-none mt-20" />
      <div className="absolute bottom-16 right-8 w-[580px] h-[580px] bg-[#B9DCEB]/22 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#DDF3FA]/35 rounded-full blur-[160px] pointer-events-none" />

      {/* Minimal Geometric Ice Crystal Lines Accent (Subtle Scandinavian Facets) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.22] stroke-[#83B9D0]"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <path d="M 80 120 L 260 220 L 160 380 Z" strokeWidth="0.75" strokeDasharray="3 6" />
        <path d="M 1320 180 L 1420 320 L 1240 420 Z" strokeWidth="0.75" strokeDasharray="4 8" />
        <path d="M 1200 780 L 1380 920 L 1260 1080 Z" strokeWidth="0.75" strokeDasharray="3 6" />
        <circle cx="260" cy="220" r="3" fill="#83B9D0" fillOpacity="0.4" />
        <circle cx="1420" cy="320" r="3" fill="#83B9D0" fillOpacity="0.4" />
        <circle cx="1380" cy="920" r="3" fill="#83B9D0" fillOpacity="0.4" />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* ========================================================
            ARCTIC MINIMAL HEADER: Badge, Title & Profile Action
            ======================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>


            <div className="flex items-center gap-4 sm:gap-6">
              <div className="gh-loader shrink-0 flex items-center justify-center">
                <WavingOctocat size={64} />
              </div>
              <div className="gh-display-title overflow-hidden">
                <h2
                  className="font-dm-serif text-5xl sm:text-7xl md:text-8xl text-[#172B3A] leading-[0.96] tracking-tight select-none"
                  aria-label={t("GitHub Activity", "Activité GitHub")}
                >
                  <span className="gh-title-line-1 block">GitHub</span>
                  <span className="gh-title-line-2 block italic font-normal text-[#4A7D94] drop-shadow-[0_2px_15px_rgba(74,125,148,0.3)]">
                    {t("Activity", "Activité")}
                  </span>
                </h2>
              </div>
            </div>
          </div>

          {/* Minimal Scandinavian Action Button */}
          <motion.a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="gh-profile-btn flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#172B3A] text-white text-sm font-medium hover:bg-[#12222E] hover:border-[#83B9D0] border border-[#172B3A]/30 transition-all cursor-pointer shadow-[0_4px_16px_rgba(23,43,58,0.18)] hover:shadow-[0_8px_24px_rgba(131,185,208,0.3)] self-start md:self-auto"
          >
            <GithubIcon size={16} className="text-[#B9DCEB]" /> @{personal.githubUsername}
            <ExternalLink size={13} className="text-[#83B9D0]" />
          </motion.a>
        </div>

        {/* ========================================================
            LIVE COMMIT TICKER (Frosted Glass Arctic Card)
            ======================================================== */}
        {latestCommit && (
          <div className="gh-ticker mb-8 p-3.5 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[#DCE7ED] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0]/50 transition-colors">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#83B9D0] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#83B9D0]"></span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#172B3A] bg-[#EAF1F5] border border-[#DCE7ED] px-2.5 py-0.5 rounded-full shrink-0">
                {t("Live Activity", "Activité récente")}
              </span>
              <span className="text-[#172B3A] font-medium truncate">
                {t("Pushed to", "Envoi vers")}{" "}
                <span className="font-semibold text-[#172B3A] underline decoration-[#83B9D0] underline-offset-2">
                  {latestCommit.repo}
                </span>
                {latestCommit.message ? (
                  <span className="text-[#3B5466] hidden sm:inline font-normal">
                    {" "}— &ldquo;{latestCommit.message}&rdquo;
                  </span>
                ) : null}
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0 text-[#2E4657] text-xs font-mono ml-auto sm:ml-0 font-medium">
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-[#83B9D0]" /> {latestCommit.timeAgo}
              </span>
              <a
                href={latestCommit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-xs text-[#172B3A] font-semibold hover:text-[#83B9D0] transition-colors"
              >
                View <ExternalLink size={11} />
              </a>
            </div>
          </div>
        )}

        {/* ========================================================
            GITHUB CONTRIBUTION GRAPH & LANGUAGE BREAKDOWN
            Arctic Frosted Bento Card
            ======================================================== */}
        <div className="gh-chart-card bg-white/95 backdrop-blur-md rounded-3xl border border-[#DCE7ED] p-6 sm:p-8 mb-8 overflow-hidden shadow-[0_8px_35px_rgba(131,185,208,0.12)] hover:border-[#83B9D0]/60 transition-colors">
          <GitHubContributionCalendar
            username={personal.githubUsername}
            onTotalChange={handleTotalChange}
          />

          {/* Languages Segmented Progress Bar */}
          <div className="mt-8 pt-6 border-t border-[#DCE7ED]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#172B3A] font-bold">
                {t("Language Distribution", "Répartition des langages")}
              </span>
              <span className="text-xs text-[#2E4657] font-mono font-medium">
                {stats.reposCount} {t("Repositories Analyzed", "dépôts analysés")}
              </span>
            </div>

            {/* Segmented bar with frosted track */}
            <div className="h-3 w-full rounded-full overflow-hidden flex bg-[#EAF1F5] border border-[#DCE7ED] gap-0.5 p-0.5">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                  className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-500 hover:opacity-85"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>

            {/* Language badges */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3.5">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-1.5 text-xs text-[#172B3A]">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-[#2E4657] font-mono text-[11px] font-semibold">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================
            GITHUB STATS OVERVIEW CARDS (Arctic Frosted Elevation)
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="gh-stat-card bg-white/95 backdrop-blur-md rounded-2xl border border-[#DCE7ED] p-6 text-center shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0] hover:shadow-[0_8px_30px_rgba(131,185,208,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-3xl sm:text-4xl font-black text-[#172B3A] mb-1 font-mono">
              {stats.reposCount}
              <span className="text-xl text-[#83B9D0]">+</span>
            </p>
            <p className="text-[#2E4657] text-sm font-mono font-medium">{t("Public Repositories", "Dépôts publics")}</p>
          </div>
          <div className="gh-stat-card bg-white/95 backdrop-blur-md rounded-2xl border border-[#DCE7ED] p-6 text-center shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0] hover:shadow-[0_8px_30px_rgba(131,185,208,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-3xl sm:text-4xl font-black text-[#172B3A] mb-1 font-mono">
              {stats.contributionsCount.toLocaleString("en-US")}
              <span className="text-xl text-[#83B9D0]">+</span>
            </p>
            <p className="text-[#2E4657] text-sm font-mono font-medium">{t("Contributions in Last Year", "Contributions sur un an")}</p>
          </div>
          <div className="gh-stat-card bg-white/95 backdrop-blur-md rounded-2xl border border-[#DCE7ED] p-6 text-center shadow-[0_4px_20px_rgba(131,185,208,0.08)] hover:border-[#83B9D0] hover:shadow-[0_8px_30px_rgba(131,185,208,0.18)] hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-3xl sm:text-4xl font-black text-[#172B3A] mb-1 font-mono">
              {stats.starsCount}
              <span className="text-xl text-[#83B9D0]">+</span>
            </p>
            <p className="text-[#2E4657] text-sm font-mono font-medium">{t("Stars & Interactions", "Étoiles et interactions")}</p>
          </div>
        </div>

        {/* ========================================================
            FEATURED REPOSITORIES GRID (Arctic Frosted Cards with Ice Glow)
            ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repos.map((repo) => (
            <div key={repo.name} className="gh-repo-card">
              <motion.a
                href={`${personal.github}/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="block bg-white/95 backdrop-blur-md rounded-2xl border border-[#DCE7ED] p-6 hover:border-[#83B9D0] hover:shadow-[0_12px_35px_rgba(131,185,208,0.2)] transition-all duration-300 group h-full cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <GithubIcon size={16} className="text-[#172B3A] group-hover:text-[#83B9D0] transition-colors" />
                    <span className="font-semibold text-[#172B3A] text-sm group-hover:text-[#83B9D0] transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const cloneCmd = `git clone ${personal.github}/${repo.name}.git`;
                        navigator.clipboard.writeText(cloneCmd);
                        setCopiedRepo(repo.name);
                        setTimeout(() => setCopiedRepo(null), 2000);
                      }}
                      title="Copy git clone command"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#EAF1F5] border border-[#DCE7ED] hover:bg-[#DDF3FA] hover:border-[#83B9D0] text-[#172B3A] transition-all cursor-pointer"
                    >
                      {copiedRepo === repo.name ? (
                        <>
                          <Check size={11} className="text-[#83B9D0]" />
                          <span className="text-[#83B9D0] font-semibold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={11} />
                          <span>clone</span>
                        </>
                      )}
                    </button>
                    <ExternalLink
                      size={13}
                      className="text-[#647887] group-hover:text-[#83B9D0] transition-colors"
                    />
                  </div>
                </div>

                <p className="text-[#2E4657] text-xs leading-relaxed mb-4 font-sans font-normal">{t(repo.description, repo.descriptionFr)}</p>

                <div className="flex items-center justify-between text-xs text-[#2E4657] font-mono pt-3 border-t border-[#DCE7ED]">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shadow-xs"
                      style={{ background: langColors[repo.language] || "#83B9D0" }}
                    />
                    <span className="text-[#172B3A] font-medium">{repo.language}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 hover:text-[#83B9D0] transition-colors">
                      <Star size={11} className="text-[#83B9D0]" /> <span className="text-[#172B3A] font-semibold">{repo.stars}</span>
                    </span>
                    <span className="flex items-center gap-1 hover:text-[#172B3A] transition-colors">
                      <GitFork size={11} className="text-[#2E4657]" /> <span className="text-[#172B3A] font-semibold">{repo.forks}</span>
                    </span>
                  </div>
                </div>
              </motion.a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
