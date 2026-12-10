"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/data/site";

const moments = [
  { label: "Bird walks", note: "Morning trails and shared sightings" },
  { label: "Nature stories", note: "Moments from the field" },
  { label: "Community", note: "People who love the outdoors" },
  { label: "Conservation", note: "Awareness and care in action" },
];

export function InstagramSection() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-paper px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Follow the journey"
            title="Life with the tribe, in the wild."
            description="Walk highlights, bird moments, community stories, and glimpses from the field — shared as they happen."
          />
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start pb-2 text-[12px] font-semibold tracking-[0.16em] uppercase text-forest transition-colors hover:text-forest-deep"
          >
            <InstagramIcon className="h-4 w-4" />
            {site.instagramHandle}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map((m, i) => (
            <motion.a
              key={m.label}
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: reduce ? 0 : i * 0.06 }}
              className="group block"
              aria-label={`View ${m.label} on Instagram`}
            >
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive/80">0{i + 1}</p>
              <p className="mt-4 font-serif text-[2rem] leading-none tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-forest">
                {m.label}
              </p>
              <p className="mt-3 max-w-[16rem] text-[15px] leading-[1.85] text-ink-muted">{m.note}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-forest">
                See on Instagram
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
