"use client";

import { motion } from "motion/react";

interface HeroProps {
  name: string;
  role: string;
  tagline: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ name, role, tagline }: HeroProps) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen scroll-mt-24 flex-col items-center justify-center gap-4 overflow-hidden px-6 text-center"
    >
      {/* soft glow behind the text */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative text-sm font-medium uppercase tracking-widest text-accent-bright"
      >
        {role}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease }}
        className="relative font-heading text-5xl font-semibold sm:text-7xl"
      >
        {name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease }}
        className="relative max-w-xl text-lg text-foreground/70"
      >
        {tagline}
      </motion.p>
    </section>
  );
}
