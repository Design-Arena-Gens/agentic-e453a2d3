'use client';

import Link from "next/link";
import { motion } from "framer-motion";

export function NavBar() {
  return (
    <motion.nav
      className="sticky top-6 z-30 mx-auto flex w-[min(1040px,92%)] items-center justify-between rounded-full border border-acid/20 bg-ink/80 px-6 py-3 text-[11px] uppercase tracking-[0.4em] text-acid/70 backdrop-blur-lg shadow-glow"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Link href="/" className="flex items-center gap-3 text-acid">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-acid/30 bg-acid/15 text-xs">
          KT
        </span>
        Kiran Tea
      </Link>

      <div className="hidden items-center gap-6 md:flex">
        <Link
          href="#drop"
          className="transition hover:text-acid hover:drop-shadow-[0_0_15px_rgba(204,255,0,0.4)]"
        >
          Drop
        </Link>
        <Link
          href="#ritual"
          className="transition hover:text-acid hover:drop-shadow-[0_0_15px_rgba(204,255,0,0.4)]"
        >
          Ritual
        </Link>
        <Link
          href="#collective"
          className="transition hover:text-acid hover:drop-shadow-[0_0_15px_rgba(204,255,0,0.4)]"
        >
          Collective
        </Link>
      </div>

      <button className="rounded-full border border-acid/30 bg-acid text-ink px-4 py-2 text-[10px] uppercase tracking-[0.5em] transition hover:shadow-neon">
        Join
      </button>
    </motion.nav>
  );
}
