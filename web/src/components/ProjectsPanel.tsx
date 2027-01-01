import NextLink from "next/link";
import { getProjects } from "@/lib/api";
import { Panel } from "./Panel";
import { StatusBadge } from "./StatusBadge";

// One row per project; each row links to /projects/<slug>.
export async function ProjectsPanel() {
  const projects = await getProjects();

  return (
    <Panel label={`projects · ${projects.length}`}>
      <ul className="divide-y divide-line">
        {projects.map((p) => (
          <li key={p.slug}>
            <NextLink
              href={`/projects/${p.slug}`}
              className="group grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-white group-hover:text-lapis">{p.name}</span>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-1 text-sm text-muted">{p.tagline}</p>
              </div>
              <p className="font-mono text-xs text-muted sm:text-right">
                {p.stack.slice(0, 3).join(" · ")}
                <span className="ml-2 text-saffron group-hover:translate-x-1">→</span>
              </p>
            </NextLink>
          </li>
        ))}
      </ul>
    </Panel>
  );
}