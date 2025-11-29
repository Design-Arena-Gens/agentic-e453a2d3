'use client';

import { motion } from "framer-motion";

const ritualSteps = [
  {
    label: "01",
    title: "Wake the Leaves",
    description:
      "Preheat your glassware. Pour a 20ml flash of 92°C water over the leaves to bloom the aroma—discard the rinse.",
  },
  {
    label: "02",
    title: "Steep in Silence",
    description:
      "3 minutes. No doomscrolling. Let the oxidized tips open. Watch the liquor shift from pale gold to amber.",
  },
  {
    label: "03",
    title: "Pour with Intent",
    description:
      "Single stream pour. No filters. Let the microfoam sit like a mirror and sip when the heat softens.",
  },
];

export function RitualSection() {
  return (
    <section
      id="ritual"
      className="mx-auto mt-12 grid max-w-5xl gap-8 rounded-[2.5rem] border border-acid/15 bg-ink/60 p-10 shadow-glow backdrop-blur-lg md:grid-cols-[1.1fr_1fr]"
    >
      <div className="flex flex-col gap-6">
        <p className="text-xs uppercase tracking-[0.45em] text-acid/50">
          Ritual Protocol
        </p>
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight text-acid">
          Brewing instructions curated for night owls & dawn breakers.
        </h2>
        <p className="text-sm leading-relaxed text-acid/70">
          Each Kiran Tea drop ships with NFC scans linking to curated ambient
          sets. Sync with the playlist, follow the ritual, flex the finish on
          socials. You&apos;re not buying tea—you&apos;re joining the collective
          of main characters.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {ritualSteps.map((step, index) => (
          <motion.div
            key={step.label}
            className="group relative overflow-hidden rounded-2xl border border-acid/15 bg-ink/80 p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.6 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-acid/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="relative flex items-start gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.6em] text-acid/60">
                {step.label}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl text-acid">
                  {step.title}
                </h3>
                <p className="text-xs leading-6 text-acid/60">
                  {step.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
