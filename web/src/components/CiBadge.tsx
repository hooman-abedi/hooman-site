import NextImage from "next/image";

const REPO = "https://github.com/hooman-abedi/hooman-site";

// GitHub draws this badge live: green "passing" or red "failing" for the latest run on main.
export function CiBadge() {
  return (
    <a href={`${REPO}/actions/workflows/ci.yml`} className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-white">
      <NextImage
        src={`${REPO}/actions/workflows/ci.yml/badge.svg?branch=main`}
        alt="CI status"
        width={96}
        height={20}
        unoptimized
      />
      tests run on every push
    </a>
  );
}