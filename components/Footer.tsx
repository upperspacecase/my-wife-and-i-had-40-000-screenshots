const LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "mailto:hello@example.com" },
  { label: "X", href: "https://x.com" },
  { label: "GitHub", href: "https://github.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/[0.06] bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink/55">
          Made for iPhone couples & new parents. iCloud-synced, not server-hosted.
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="cursor-pointer text-ink/65 transition-colors duration-150 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
