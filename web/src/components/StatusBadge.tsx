import type { ProjectStatus } from "@/lib/api";

// Colour encodes state: turquoise = running, lapis = demo, saffron = still being built.
const styles: Record<ProjectStatus, { text: string; dot: string; label: string }> = {
  live: { text: "text-turquoise border-turquoise/40", dot: "bg-turquoise", label: "live" },
  demo: { text: "text-lapis border-lapis/40", dot: "bg-lapis", label: "demo" },
  building: { text: "text-saffron border-saffron/40", dot: "bg-saffron", label: "building" },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = styles[status];
  return (
    <span className={`inline-flex items-center gap-2 rounded border px-2 py-0.5 font-mono text-xs ${s.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}