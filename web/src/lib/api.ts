// Where the Next.js server finds the API.
// In Docker this is http://api:4000 (set in docker-compose.yml).
const API_URL = process.env.API_URL ?? "http://localhost:4000";

export type Profile = {
  name: string;
  nameFa: string;
  role: string;
  stack: string[];
  location: string;
  openToWork: boolean;
  summary: string;
  links: { github: string; linkedin: string; email: string };
};

export type ProjectStatus = "live" | "demo" | "building";

// What the home page cards need.
export type ProjectSummary = {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  status: ProjectStatus;
  stack: string[];
  repoUrl: string | null;
  demoUrl: string | null;
  previewUrl: string | null;
};

// What a project's own page needs: the card fields plus summary and features.
export type Project = ProjectSummary & {
  summary: string;
  features: { title: string; description: string }[];
};

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

export function getProfile() {
  return get<Profile>("/api/profile");
}

export function getProjects() {
  return get<ProjectSummary[]>("/api/projects");
}

// Returns null when the API says 404, so the page can show "not found".
export async function getProject(slug: string): Promise<Project | null> {
  const res = await fetch(`${API_URL}/api/projects/${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GET /api/projects/${slug} failed: ${res.status}`);
  return res.json();
}