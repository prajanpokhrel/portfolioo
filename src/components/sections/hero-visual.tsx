"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const uiLines = [
  { width: "70%" },
  { width: "45%" },
  { width: "85%" },
];

/** An abstract, code-free visual standing in for "an app being built" — a floating device frame with skeleton UI. */
export function HeroVisual() {
  const reduced = useReducedMotion();

  const float = (amplitude: number, duration: number, delay = 0) =>
    reduced
      ? {}
      : {
          animate: { y: [0, -amplitude, 0] },
          transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <div className="relative mx-auto h-[380px] w-[260px] sm:h-[440px] sm:w-[300px]">
      <motion.div
        aria-hidden
        className="absolute left-6 top-10 h-10 w-10 rounded-md border border-border"
        {...float(10, 5)}
      />
      <motion.div
        aria-hidden
        className="absolute right-2 top-28 h-6 w-6 rounded-sm border border-accent/40"
        {...float(8, 4.5, 0.4)}
      />
      <motion.div
        aria-hidden
        className="absolute bottom-16 left-0 h-8 w-8 rounded-full border border-border"
        {...float(12, 6, 0.8)}
      />

      <motion.div
        className="relative flex h-full w-full flex-col rounded-[28px] border border-border bg-surface p-4 shadow-2xl shadow-black/10"
        {...float(14, 6)}
      >
        <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-border" />

        <div className="flex-1 space-y-3">
          {uiLines.map((line, index) => (
            <div
              key={index}
              className="h-2.5 rounded-full bg-border"
              style={{ width: line.width }}
            />
          ))}

          <div className="mt-6 h-20 rounded-xl border border-border" />

          <div className="mt-4 h-9 w-28 rounded-md bg-accent" />
        </div>

        <div className="mt-4 flex items-center justify-center gap-6 border-t border-border pt-3">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
        </div>
      </motion.div>
    </div>
  );
}
