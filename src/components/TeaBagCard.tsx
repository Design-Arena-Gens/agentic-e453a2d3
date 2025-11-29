'use client';

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMemo } from "react";
import type { PointerEvent } from "react";

function useParallaxTilt() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, {
    stiffness: 200,
    damping: 20,
    mass: 0.6,
  });
  const springY = useSpring(rotateY, {
    stiffness: 200,
    damping: 20,
    mass: 0.6,
  });

  const boxShadow = useTransform(springY, (y) => {
    return `0 ${Math.max(-y, 0) * 1.2 + 25}px 35px rgba(0, 0, 0, 0.35), inset 0 0 55px rgba(204,255,0,0.15)`;
  });

  return useMemo(
    () => ({
      rotateX: springX,
      rotateY: springY,
      boxShadow,
      handlePointerMove: (event: PointerEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const middleX = rect.width / 2;
        const middleY = rect.height / 2;

        const rotateMax = 12;
        rotateY.set(((x - middleX) / middleX) * rotateMax);
        rotateX.set(-((y - middleY) / middleY) * rotateMax);
      },
      handlePointerLeave: () => {
        rotateX.set(0);
        rotateY.set(0);
      },
    }),
    [boxShadow, rotateX, rotateY, springX, springY]
  );
}

export function TeaBagCard() {
  const { rotateX, rotateY, boxShadow, handlePointerMove, handlePointerLeave } =
    useParallaxTilt();

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        boxShadow,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative flex h-full min-h-[22rem] w-full flex-col justify-between overflow-hidden rounded-3xl border border-acid/15 bg-white/6 p-8 text-acid/90 backdrop-blur-md"
    >
      <div className="absolute inset-[-1px] bg-gradient-to-br from-acid/20 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="absolute inset-0 mix-blend-overlay">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(204,255,0,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_55%)]" />
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.4em] text-acid/60">
          Drop 01
        </span>
        <span className="rounded-full border border-acid/20 bg-ink/50 px-3 py-1 text-[10px] uppercase tracking-[0.3em]">
          Limited
        </span>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center">
        <div className="relative flex h-48 w-36 items-center justify-center">
          <div className="absolute inset-0 rounded-[2rem] bg-ink/70 blur-3xl opacity-70" />
          <motion.div
            className="relative h-full w-full rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/15 via-white/5 to-white/0 backdrop-blur-lg"
            animate={{ y: ["0%", "-6%", "0%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="absolute left-1/2 top-4 h-2 w-24 -translate-x-1/2 rounded-full bg-white/60 blur-[2px]" />
            <div className="absolute inset-3 rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/0" />
            <div className="absolute inset-x-6 top-8 h-28 rounded-full bg-gradient-to-b from-acid/60 via-acid/20 to-transparent opacity-90" />
            <div className="absolute inset-x-10 bottom-6 h-14 rounded-full border border-white/10 bg-white/10 mix-blend-screen backdrop-blur">
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.35em] text-ink">
                Glass Drop
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm uppercase tracking-[0.4em] text-acid/70">
            ₹900 / The Good Stuff
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-acid/50">
            250g micro-batch | ships worldwide
          </span>
        </div>
        <button className="rounded-full border border-acid bg-acid px-6 py-2 text-xs uppercase tracking-[0.3em] text-ink transition hover:shadow-neon">
          Add
        </button>
      </div>
    </motion.div>
  );
}
