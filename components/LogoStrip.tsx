type Logo = {
  name: string;
  node: React.ReactNode;
};

const LOGOS: Logo[] = [
  {
    name: "TechCrunch",
    node: (
      <span className="font-black tracking-tight text-[20px]">
        Tech<span className="rounded-sm bg-ink px-1 text-paper">Crunch</span>
      </span>
    ),
  },
  {
    name: "The New York Times",
    node: (
      <span
        style={{
          fontFamily:
            "'New York', 'Times New Roman', Georgia, serif",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          fontStyle: "italic",
        }}
        className="text-[18px]"
      >
        The N.Y. Times
      </span>
    ),
  },
  {
    name: "Wired",
    node: (
      <span
        className="text-[20px] font-black tracking-[0.1em]"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        WIRED
      </span>
    ),
  },
  {
    name: "Axios",
    node: (
      <span className="flex items-center text-[20px] font-black">
        Axios
        <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-ink" />
      </span>
    ),
  },
  {
    name: "Stripe",
    node: (
      <span
        className="text-[22px] font-extrabold italic tracking-tight"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        stripe
      </span>
    ),
  },
  {
    name: "Shutter",
    node: (
      <span className="inline-flex items-center gap-1.5">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <circle cx="12" cy="12" r="3" fill="#FAFAF7" />
        </svg>
        <span className="text-[16px] font-bold tracking-tight">Shutter</span>
      </span>
    ),
  },
  {
    name: "Swipe",
    node: (
      <span className="inline-flex items-center gap-1.5">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
          <path
            d="M6 4 C 2 8, 2 16, 6 20 L 18 20 C 22 16, 22 8, 18 4 Z"
            fill="currentColor"
          />
        </svg>
        <span className="text-[17px] font-extrabold italic tracking-tight">
          swipe
        </span>
      </span>
    ),
  },
];

export function LogoStrip() {
  return (
    <section className="border-t border-ink/[0.06] bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <p className="mb-7 text-[14px] font-medium text-ink/55">
          Built by readers of
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 text-ink/85">
          {LOGOS.map((l) => (
            <div
              key={l.name}
              className="opacity-80 transition-opacity duration-200 hover:opacity-100"
              aria-label={l.name}
            >
              {l.node}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
