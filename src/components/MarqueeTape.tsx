const mantra = "NO DUST. NO FILLERS. JUST LEAVES.";

export function MarqueeTape() {
  return (
    <div className="relative z-20 mt-16 w-full overflow-hidden border-y border-acid/30 bg-ink/70 py-4">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.4),transparent)]" />
      <div className="flex items-center text-[clamp(1rem,2vw,1.3rem)] font-semibold uppercase tracking-[0.5em] text-acid">
        <div
          aria-hidden="true"
          className="flex animate-marquee whitespace-nowrap"
          role="marquee"
        >
          {Array.from({ length: 8 }).map((_, index) => (
            <span
              key={index}
              className="mx-8 text-acid/90 transition hover:text-acid"
            >
              {mantra}
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex animate-marquee whitespace-nowrap"
          role="marquee"
          style={{ animationDelay: "-9s" }}
        >
          {Array.from({ length: 8 }).map((_, index) => (
            <span
              key={`clone-${index}`}
              className="mx-8 text-acid/90 transition hover:text-acid"
            >
              {mantra}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
