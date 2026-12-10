"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { events } from "@/data/events";
import { site } from "@/data/site";

export function UpcomingEvents() {
  const reduce = useReducedMotion();
  const upcoming = events.filter((e) => e.status === "upcoming");

  return (
    <section className="bg-paper px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Walks & gatherings"
              title="Step outside. Something wonderful is waiting."
              description="Our walks and sessions are welcoming spaces to learn, observe, and meet fellow nature lovers. Dates are shared on Instagram and our community channels."
            />
            <div className="mt-10">
              <ButtonLink href="/events" variant="ghost">
                See all events
              </ButtonLink>
            </div>
          </div>

          <div>
            {upcoming.length === 0 ? (
              <div className="border-t border-line pt-8">
                <p className="font-serif text-3xl text-ink">New walks are on the horizon.</p>
                <p className="mt-4 max-w-lg text-[17px] leading-[1.9] text-ink-muted">
                  There are no confirmed events listed at the moment. Follow along on Instagram for the latest announcements and walk updates.
                </p>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] uppercase text-forest transition-colors hover:text-forest-deep"
                >
                  Follow {site.instagramHandle}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              upcoming.map((event) => (
                <motion.article
                  key={event.id}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7 }}
                  className="border-t border-line pt-8"
                >
                  <div className="max-w-2xl">
                    <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">
                      Upcoming / sample listing
                    </p>
                    <h3 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
                      {event.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-[16px] leading-[1.85] text-ink-muted">{event.description}</p>

                    <dl className="mt-8 space-y-3 text-[14px] text-ink">
                      <div className="flex gap-4">
                        <dt className="w-24 shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-olive pt-1">Date</dt>
                        <dd className="text-ink-muted">{event.date}</dd>
                      </div>
                      <div className="flex gap-4">
                        <dt className="w-24 shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-olive pt-1">Time</dt>
                        <dd className="text-ink-muted">{event.time}</dd>
                      </div>
                      <div className="flex gap-4">
                        <dt className="w-24 shrink-0 text-[10px] font-semibold tracking-[0.18em] uppercase text-olive pt-1">Location</dt>
                        <dd className="text-ink-muted">{event.location}</dd>
                      </div>
                    </dl>

                    <div className="mt-8">
                      <Link href="/events" className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] uppercase text-forest transition-colors hover:text-forest-deep">
                        View details
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
