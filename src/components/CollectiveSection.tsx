'use client';

import { motion } from "framer-motion";

const drops = [
  { city: "Mumbai", vibe: "Gallery Pop-up", date: "Dec 20" },
  { city: "Berlin", vibe: "Midnight Brew Lab", date: "Jan 12" },
  { city: "Tokyo", vibe: "Lo-fi Tea Listening", date: "Feb 03" },
];

export function CollectiveSection() {
  return (
    <section
      id="collective"
      className="mx-auto mt-24 flex max-w-4xl flex-col gap-8 text-acid"
    >
      <div className="flex flex-col gap-2 text-acid/70 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-acid/50">
            Community
          </p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] text-acid">
            Kiran Collective
          </h2>
        </div>
        <p className="max-w-sm text-xs uppercase tracking-[0.3em] text-acid/50">
          RSVP to city takeovers. Limited spots. Proof of brew required.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {drops.map((drop, index) => (
          <motion.article
            key={drop.city}
            className="relative overflow-hidden rounded-2xl border border-acid/20 bg-ink/80 p-6 backdrop-blur-lg"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-acid/10 via-transparent to-transparent opacity-0 transition hover:opacity-100" />
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-acid/60">
                <span>{drop.date}</span>
                <span>Drop RSVP</span>
              </div>
              <h3 className="font-display text-3xl text-acid">{drop.city}</h3>
              <p className="text-xs uppercase tracking-[0.25em] text-acid/50">
                {drop.vibe}
              </p>
              <button className="mt-4 self-start rounded-full border border-acid/40 px-5 py-2 text-[10px] uppercase tracking-[0.4em] text-acid transition hover:border-acid hover:text-acid">
                Join Waitlist
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
