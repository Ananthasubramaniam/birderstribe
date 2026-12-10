"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";

const pillars = [
  {
    title: "Observe with care",
    description:
      "Mindful birding means watching quietly, keeping distance, and letting wildlife be wild.",
  },
  {
    title: "Learn from nature",
    description:
      "Every outing is a chance to understand habitats, seasons, and the delicate connections that sustain life.",
  },
  {
    title: "Give back together",
    description:
      "Through awareness and community action, we nurture a culture that values and protects local natural spaces.",
  },
];

export function Conservation() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-paper px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="lg:pt-6"
        >
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">A shared responsibility</p>
          <blockquote className="mt-8 max-w-md font-serif text-[2rem] leading-[1.35] tracking-[-0.01em] text-ink sm:text-[2.5rem]">
            “When we notice more, we care more.”
          </blockquote>
          <p className="mt-8 max-w-sm text-[16px] leading-[1.9] text-ink-muted">
            The wetlands, trees, and green edges of Chennai hold more life than we often pause to see.
          </p>
          <p className="mt-10 text-[11px] tracking-[0.18em] uppercase text-olive">Chennai’s living landscapes</p>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <SectionHeading
            eyebrow="Conservation & purpose"
            title="Birding with purpose, rooted in respect."
            description="Birds are storytellers of the landscapes they inhabit. By paying attention to them, we also learn to care for the wetlands, trees, and green spaces that sustain life around Chennai."
          />

          <div className="mt-12 space-y-8">
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-line pt-7">
                <span className="font-serif text-lg text-moss">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-[1.75rem] leading-tight text-ink">{pillar.title}</h3>
                  <p className="mt-2 max-w-md text-[16px] leading-[1.85] text-ink-muted">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
