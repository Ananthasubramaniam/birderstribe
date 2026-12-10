"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { activities } from "@/data/activities";

export function FeaturedActivities() {
  const reduce = useReducedMotion();
  const featured = activities.slice(0, 4);

  return (
    <section className="bg-paper-warm px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Experiences that bring you closer to nature."
            description="From quiet morning walks to hands-on learning, our activities are designed to spark curiosity and nurture a deeper respect for the living world."
          />
          <div className="flex-none pb-2">
            <ButtonLink href="/activities" variant="ghost">
              View all activities
            </ButtonLink>
          </div>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-12 border-t border-line pt-10 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((activity, i) => (
            <motion.article
              key={activity.slug}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: reduce ? 0 : i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href="/activities" className="group block">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-[2rem] leading-[1.1] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-forest">
                  {activity.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.85] text-ink-muted">{activity.shortDescription}</p>
                <p className="mt-6 text-[11px] tracking-[0.14em] uppercase text-olive/80">{activity.note}</p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
