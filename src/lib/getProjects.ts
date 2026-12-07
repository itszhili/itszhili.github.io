import { GITHUB_USER, PROJECTS } from "../config";

export interface Project {
  title: string;
  desc: string;
  url: string;
  img: string;
  badge?: string;
  language?: string;
  topics: string[];
  stars: number;
  updated?: Date;
}

// Fetch once per build and share between pages.
let cache: Promise<Project[]> | undefined;

export default function getProjects(): Promise<Project[]> {
  cache ??= Promise.all(PROJECTS.map(loadProject));
  return cache;
}

async function loadProject({ repo, title, desc, badge, language, img }: (typeof PROJECTS)[number]): Promise<Project> {
  const url = `https://github.com/${GITHUB_USER}/${repo}`;
  const preview = `https://opengraph.githubassets.com/1/${GITHUB_USER}/${repo}`;
  const fallback = { title: title ?? repo, desc: desc ?? "", url, img: img ?? preview, badge, language, topics: [], stars: 0 };

  // Optional token avoids the 60 requests/hour limit for unauthenticated calls.
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (import.meta.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${import.meta.env.GITHUB_TOKEN}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo}`, { headers });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const data = await res.json();
    return {
      ...fallback,
      desc: desc ?? data.description ?? "",
      language: language ?? data.language ?? undefined,
      topics: data.topics ?? [],
      stars: data.stargazers_count ?? 0,
      updated: data.pushed_at ? new Date(data.pushed_at) : undefined,
    };
  } catch (err) {
    console.warn(`[projects] Could not fetch ${repo} from GitHub, using fallback: ${err}`);
    return fallback;
  }
}
