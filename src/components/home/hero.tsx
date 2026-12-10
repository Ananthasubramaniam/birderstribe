"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#ece8de]">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 75% 35%, rgba(110,122,95,0.18), transparent 70%), radial-gradient(ellipse 40% 40% at 15% 75%, rgba(47,74,55,0.08), transparent 70%)",
        }}
      />
      <div className="absolute right-0 top-0 hidden h-full w-px bg-line/70 lg:block lg:right-[12%]" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-line/70" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] px-5 pb-14 pt-32 sm:px-8 sm:pb-18 lg:px-10 lg:pb-20 lg:pt-40">
        <div className="max-w-3xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex items-center gap-4 text-[11px] font-semibold tracking-[0.3em] uppercase text-olive"
          >
            <span className="inline-block h-px w-8 bg-olive/50" aria-hidden="true" />
            Chennai, Tamil Nadu
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl font-serif text-[clamp(2.9rem,7vw,5.6rem)] leading-[0.93] tracking-[-0.03em] text-ink text-balance"
          >
            Discover the world
            <span className="block text-forest">beyond what you see.</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-[17px] leading-[1.9] text-ink-muted sm:text-[19px]"
          >
            An invitation to explore birds, connect with nature, and contribute to the
            conservation of our natural world &mdash; one walk at a time.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <ButtonLink href="/activities" variant="primary">
              Explore Our Activities
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost" className="text-forest hover:text-forest-deep">
              Join the Community
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-16 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-6"
          >
            <p className="max-w-sm font-serif text-[1.35rem] leading-snug text-ink">
              Birding with purpose.
              <span className="block text-ink-muted">A community for Chennai&apos;s curious.</span>
            </p>
            <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-olive">
              Walks / Learning / Conservation
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
