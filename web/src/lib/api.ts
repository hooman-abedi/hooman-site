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

export async function getProfile(): Promise<Profile> {
  const res = await fetch(`${API_URL}/api/profile`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Profile request failed: ${res.status}`);
  return res.json();
}