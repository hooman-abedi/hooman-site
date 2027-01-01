// The bordered box every dashboard panel sits in, with a small mono label on top.
export function Panel({
  label,
  children,
  className = "",
}: {
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-lg border border-line bg-panel p-6 ${className}`}>
      {label && (
        <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">{label}</h2>
      )}
      {children}
    </section>
  );
}

// Grey pulsing box shown while a panel waits for the API.
export function PanelLoading({ label, height = "h-40" }: { label: string; height?: string }) {
  return (
    <section className={`${height} animate-pulse rounded-lg border border-line bg-panel p-6 font-mono text-sm text-muted`}>
      loading {label}…
    </section>
  );
}