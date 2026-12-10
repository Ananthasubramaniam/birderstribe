"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";

export function Introduction() {
  const reduce = useReducedMotion();
  return (
    <section id="introduction" className="bg-paper px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:pt-6"
        >
          <SectionHeading
            eyebrow="Welcome to BirdersTribe"
            title="A community built on curiosity, care, and the joy of noticing."
            description="BirdersTribe brings people in Chennai closer to the birds and natural spaces around them. Through guided walks, shared learning, and conservation-minded action, we make room for everyone to explore with wonder and responsibility."
          />
          <div className="mt-12 grid gap-10 border-t border-line pt-8 sm:grid-cols-2 sm:gap-12">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-olive">For every curious mind</p>
              <p className="mt-3 text-[16px] leading-[1.9] text-ink-muted">
                You don&apos;t need to be an expert. Just a willingness to look up, listen, and learn.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-olive">Rooted in Chennai</p>
              <p className="mt-3 text-[16px] leading-[1.9] text-ink-muted">
                From wetlands to neighbourhood green pockets, we celebrate the living landscapes of our city.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-line pt-8 lg:pt-10"
        >
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">A note from the field</p>
          <blockquote className="mt-8 max-w-xl font-serif text-[2rem] leading-[1.35] tracking-[-0.01em] text-ink sm:text-[2.4rem]">
            “Birding is not just about spotting birds.”
          </blockquote>
          <p className="mt-6 max-w-md text-[17px] leading-[1.9] text-ink-muted">
            It&apos;s about noticing the world they belong to — the trees, the water, the light, and the quiet
            company of others who care to look.
          </p>
          <p className="mt-10 text-[11px] tracking-[0.18em] uppercase text-olive">Chennai, Tamil Nadu</p>
        </motion.div>
      </div>
    </section>
  );
}
