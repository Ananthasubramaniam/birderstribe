"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";

export function ClosingCta() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-forest-deep px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#c9d4b8]">
          The outdoors is calling
        </p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[#f7f4ee] text-balance sm:text-5xl lg:text-6xl">
          There&apos;s a whole world waiting
          <span className="block text-[#d5deca]">just outside your door.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-[17px] leading-[1.9] text-[#dde4d6]">
          Join BirdersTribe and discover the birds, landscapes, and people that make
          every walk worth remembering.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <ButtonLink href="/contact" variant="light" className="bg-transparent">
            Join the Community
          </ButtonLink>
          <ButtonLink
            href="https://www.instagram.com/birderstribe/"
            external
            variant="ghost"
            className="text-[#f0f3ea] hover:text-white"
          >
            Follow on Instagram
          </ButtonLink>
        </div>
      </motion.div>
    </section>
  );
}
