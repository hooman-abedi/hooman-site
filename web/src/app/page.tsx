import { Suspense } from "react";
import { getProfile } from "@/lib/api";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      {/* Shows a placeholder until the API answers */}
      <Suspense fallback={<StripLoading />}>
        <ProfileStrip />
      </Suspense>

      <p className="mt-6 font-mono text-xs text-muted">
        <span className="text-saffron">●</span> more panels coming in the next steps
      </p>
    </main>
  );
}

function StripLoading() {
  return (
    <section className="h-56 animate-pulse rounded-lg border border-line bg-panel p-6 font-mono text-sm text-muted">
      loading profile…
    </section>
  );
}

// Top strip: everything a recruiter needs in 10 seconds
async function ProfileStrip() {
  const profile = await getProfile();

  return (
    <section className="rounded-lg border border-line bg-panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-fa text-xl text-turquoise">
            <span dir="rtl" lang="fa">{profile.nameFa}</span>
          </p>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight text-white">
            {profile.name}
          </h1>
          <p className="mt-2 font-mono text-sm text-muted">
            {profile.role} · {profile.stack.join(" · ")} · {profile.location}
          </p>
        </div>

        {profile.openToWork && (
          <span className="flex items-center gap-2 rounded border border-turquoise/40 px-3 py-1 font-mono text-xs text-turquoise">
            <span className="h-2 w-2 animate-pulse rounded-full bg-turquoise" />
            open to work
          </span>
        )}
      </div>

      <p className="mt-5 max-w-2xl">{profile.summary}</p>

      <div className="mt-6 flex flex-wrap gap-3 font-mono text-sm">
        <a className="rounded bg-lapis px-4 py-2 text-white hover:opacity-90" href={profile.links.github}>
          GitHub
        </a>
        <a className="rounded border border-line px-4 py-2 hover:border-lapis" href={profile.links.linkedin}>
          LinkedIn
        </a>
        <a className="rounded border border-line px-4 py-2 hover:border-saffron" href={`mailto:${profile.links.email}`}>
          {profile.links.email}
        </a>
      </div>
    </section>
  );
}