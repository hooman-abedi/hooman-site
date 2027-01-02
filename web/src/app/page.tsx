import { Suspense } from "react";
import { ProfileStrip } from "@/components/ProfileStrip";
import { ProjectsPanel } from "@/components/ProjectsPanel";
import { Panel, PanelLoading } from "@/components/Panel";
import { ContactForm } from "@/components/ContactForm";
import { CiBadge } from "@/components/CiBadge";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
      {/* Each panel loads on its own: a slow one never blocks the others */}
      <Suspense fallback={<PanelLoading label="profile" height="h-56" />}>
        <ProfileStrip />
      </Suspense>

      <Suspense fallback={<PanelLoading label="projects" height="h-72" />}>
        <ProjectsPanel />
      </Suspense>
      <Panel label="contact">
        <ContactForm />
      </Panel>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <CiBadge />
        <span className="font-mono text-xs text-muted">built with Next.js, Express, ASP.NET Core and PostgreSQL</span>
      </footer>
    </main>
  );
}