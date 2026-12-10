"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";

const people = [
  {
    title: "Beginners",
    text: "New to birding? You'll find a welcoming place to start, learn, and ask questions.",
  },
  {
    title: "Birdwatchers",
    text: "Share the joy of sightings, seasons, and the quiet patience that birding teaches.",
  },
  {
    title: "Photographers",
    text: "Document nature with intention — capturing beauty while respecting the life around it.",
  },
  {
    title: "Nature Enthusiasts",
    text: "If you care about green spaces and the world outdoors, there’s a place for you here.",
  },
];

export function CommunityInvite() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-paper-warm px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="The community"
              title="Come as you are. Leave seeing more."
              description="BirdersTribe is for anyone who feels a pull toward the natural world. Some join for the birds, some for the photography, some for the quiet — everyone leaves with a deeper connection."
            />
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href="/contact" variant="primary">
                Join the Community
              </ButtonLink>
              <ButtonLink href="/about" variant="ghost">
                About BirdersTribe
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-x-10 gap-y-10 border-t border-line pt-8 sm:grid-cols-2">
            {people.map((p, i) => (
              <motion.div
                key={p.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: reduce ? 0 : i * 0.05 }}
              >
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-olive">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-[1.75rem] leading-tight text-ink">{p.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.85] text-ink-muted">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
