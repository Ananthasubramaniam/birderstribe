"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { galleryImages } from "@/data/gallery";

export function PhotoShowcase() {
  const reduce = useReducedMotion();
  const photos = galleryImages.slice(0, 3);
  const hasPhotos = photos.length > 0;

  return (
    <section className="bg-[#1f2b21] px-5 py-24 text-[#f4f2ec] sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="From the field"
            title="Moments that ask us to look closer."
            description="A growing collection of authentic moments from BirdersTribe walks and gatherings — shared as our community documents them."
            light
          />
          <div className="flex-none pb-2">
            <ButtonLink href="/gallery" variant="light">
              View the gallery
            </ButtonLink>
          </div>
        </div>

        {hasPhotos ? (
          <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-10">
            {photos.map((photo, i) => {
              const layout = ["lg:col-span-7", "lg:col-span-5 lg:pt-20", "lg:col-span-5 lg:-mt-10"][i] || "lg:col-span-4";
              const aspect = i === 0 ? "aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]" : "aspect-[4/5]";
              return (
                <motion.figure
                  key={photo.src}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: reduce ? 0 : i * 0.08 }}
                  className={layout}
                >
                  <div className={`relative overflow-hidden bg-[#344038] ${aspect}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <figcaption className="mt-4 flex items-start justify-between gap-6">
                    <div>
                      <p className="font-serif text-[1.35rem] leading-snug text-[#f3f1ea]">{photo.caption}</p>
                      <p className="mt-1 text-[11px] tracking-[0.16em] uppercase text-[#c8d2bf]">{photo.category}</p>
                    </div>
                    {photo.location ? (
                      <p className="shrink-0 pt-1 text-[10px] tracking-[0.18em] uppercase text-[#b9c5af]/80">{photo.location}</p>
                    ) : null}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        ) : (
          <div className="mt-16 border-t border-white/15 pt-10">
            <p className="max-w-md font-serif text-[1.75rem] leading-snug text-[#e9ece2]">
              The field journal is just beginning.
            </p>
            <p className="mt-4 max-w-lg text-[16px] leading-[1.9] text-[#cfd8c6]">
              Authentic photographs from BirdersTribe walks and community moments will be gathered here soon.
              Until then, the best stories are still being lived outdoors.
            </p>
            <p className="mt-10 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#b9c5af]/70">
              Chennai, Tamil Nadu
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
