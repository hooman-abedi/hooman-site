import { Suspense } from "react";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/api";
import { Panel, PanelLoading } from "@/components/Panel";
import { StatusBadge } from "@/components/StatusBadge";

// /projects/staff-builder, /projects/6ixxy, ... : [slug] is the part after /projects/.
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
      <NextLink href="/" className="font-mono text-sm text-muted hover:text-white">
        ← back to dashboard
      </NextLink>
      <Suspense fallback={<PanelLoading label="project" height="h-96" />}>
        <ProjectDetail params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound(); // shows the 404 page

  return (
    <>
      <Panel>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">{project.kind}</span>
          <StatusBadge status={project.status} />
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white">{project.name}</h1>
        <p className="mt-2 text-lg text-muted">{project.tagline}</p>
        <p className="mt-5 max-w-2xl">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3 font-mono text-sm">
          {project.demoUrl ? (
            <a className="rounded bg-lapis px-4 py-2 text-white hover:opacity-90" href={project.demoUrl}>
              Try it live
            </a>
          ) : (
            <span className="rounded border border-dashed border-line px-4 py-2 text-muted">
              live demo coming after launch
            </span>
          )}
          {project.previewUrl && (
            <a className="rounded border border-line px-4 py-2 hover:border-turquoise" href={project.previewUrl}>
              Quick preview
            </a>
          )}
          {project.repoUrl && (
            <a className="rounded border border-line px-4 py-2 hover:border-saffron" href={project.repoUrl}>
              Source code
            </a>
          )}
        </div>
      </Panel>

      <Panel label="key features">
        <ul className="grid gap-4 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f.title} className="rounded border border-line p-4">
              <h3 className="font-semibold text-white">{f.title}</h3>
              <p className="mt-1 text-sm text-muted">{f.description}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel label="stack">
        <ul className="flex flex-wrap gap-2 font-mono text-sm">
          {project.stack.map((t) => (
            <li key={t} className="rounded border border-line px-3 py-1">{t}</li>
          ))}
        </ul>
      </Panel>
    </>
  );
}