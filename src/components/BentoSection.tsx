'use client';

import { motion } from "framer-motion";
import { clsx } from "clsx";
import { TeaBagCard } from "./TeaBagCard";

type TileProps = {
  title: string;
  description: string;
  accent?: string;
  className?: string;
  footer?: React.ReactNode;
};

function Tile({ title, description, accent, className, footer }: TileProps) {
  return (
    <motion.div
      className={clsx(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-acid/10 bg-ink/60 p-6 shadow-glow backdrop-blur-lg",
        className
      )}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-acid/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-acid/60">
          <span className="h-px flex-1 bg-acid/20" />
          {accent}
          <span className="h-px flex-1 bg-acid/20" />
        </div>
        <h3 className="font-display text-4xl text-acid">{title}</h3>
        <p className="max-w-sm text-sm leading-relaxed text-acid/70">
          {description}
        </p>
      </div>
      {footer && <div className="relative z-10 mt-8">{footer}</div>}
    </motion.div>
  );
}

export function BentoSection() {
  return (
    <section
      id="drop"
      className="relative mx-auto mt-24 max-w-6xl px-5 pb-28 md:px-10"
    >
      <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-[540px] max-w-4xl bg-grain-noise opacity-40 blur-3xl" />
      <div className="mb-12 flex flex-col gap-3 text-acid/70 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.45em] text-acid/50">
            Drop Index
          </p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-acid">
            Bento Case Study
          </h2>
        </div>
        <p className="max-w-sm text-xs uppercase tracking-[0.3em] text-acid/50">
          Designed for the ritual-obsessed. Brew slow. Steep bold. Sip like you
          mean it.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <motion.div
          className="md:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <TeaBagCard />
        </motion.div>

        <div className="md:col-span-7 grid gap-6">
          <div className="grid gap-6 md:grid-cols-7">
            <Tile
              className="md:col-span-4"
              accent="Origin"
              title="Kurseong Ridge"
              description="Hand-plucked at 5,500 ft where clouds linger and terroir gets dramatic. Every lot is cupped thrice for clarity and mouthfeel."
            />
            <Tile
              className="md:col-span-3"
              accent="Flavor"
              title="Silk & Citrus"
              description="Aromas of wild honey, mellow bergamot and a smoky exhale that taps the back of your throat like vinyl crackle."
            />
          </div>

          <div className="grid gap-6 md:grid-cols-7">
            <Tile
              className="md:col-span-3"
              accent="Steep"
              title="3 mins @ 92°C"
              description="Bloom those leaves with filtered water. No kettles that whistle, only pour-overs that purr."
              footer={
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-acid/50">
                  <span>3g / 150ml</span>
                  <span>Second flush</span>
                  <span>June Harvest</span>
                </div>
              }
            />
            <Tile
              className="md:col-span-4"
              accent="Culture"
              title="Gen Z Premium"
              description="Drop culture vibes. Built for the anti-basic. Each box includes NFC playlist access and collab art prints."
              footer={
                <div className="flex items-center gap-3 text-xs tracking-[0.3em] text-acid">
                  <span className="flex h-2 w-2 animate-ping rounded-full bg-acid"></span>
                  restock: 28 nov 9pm ist
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
