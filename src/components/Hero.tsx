'use client';

import { motion } from "framer-motion";

const HERO_VIDEO =
  "https://cdn.coverr.co/videos/coverr-pouring-tea-into-cup-8505/1080p.mp4";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden rounded-b-[3rem] border border-acid/20 bg-ink shadow-glow">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        src={HERO_VIDEO}
        poster="https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=1600&q=80"
        playsInline
        autoPlay
        muted
        loop
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/65 to-ink" />

      <div className="relative z-10 flex flex-col items-center gap-12 px-6 text-center sm:px-12 md:px-20">
        <motion.span
          className="rounded-full border border-acid/20 bg-ink/60 px-5 py-2 text-xs uppercase tracking-[0.4em] text-acid/80 backdrop-blur-xs"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: "easeOut" }}
        >
          Kiran Tea Drop // 2024
        </motion.span>

        <motion.h1
          className="max-w-5xl text-balance font-display text-[clamp(3rem,9vw,7rem)] leading-[0.95] text-acid drop-shadow-[0_0_45px_rgba(204,255,0,0.25)]"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
        >
          Main Character Energy in a Cup.
        </motion.h1>

        <motion.p
          className="max-w-2xl font-code text-[0.95rem] leading-relaxed text-acid/80"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.85, ease: "easeOut" }}
        >
          Single-estate Darjeeling, ethically picked at sunrise. Zero dust, zero
          fillers, just the high-grown leaves your ritual deserves. Welcome to
          the brew drop Gen Z tastemakers stan.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, duration: 0.6, ease: "easeOut" }}
        >
          <a
            href="#drop"
            className="group inline-flex items-center gap-3 rounded-full border border-acid/30 bg-acid text-ink px-8 py-3 text-sm uppercase tracking-widest transition hover:shadow-neon"
          >
            Shop The Drop
            <span className="block h-1 w-6 origin-left scale-x-0 bg-ink transition group-hover:scale-x-100" />
          </a>
          <button
            className="inline-flex items-center gap-3 rounded-full border border-acid/15 bg-ink/60 px-8 py-3 text-sm uppercase tracking-[0.3em] text-acid/80 transition hover:border-acid hover:text-acid"
          >
            Ritual Guide
          </button>
        </motion.div>
      </div>
    </section>
  );
}
