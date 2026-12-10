import type { Metadata } from "next";
import { Calendar, Clock, MapPin, Users, Info } from "lucide-react";
import { events } from "@/data/events";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Discover BirdersTribe bird walks and nature events in Chennai. Find upcoming gatherings and join the community.",
};

export default function EventsPage() {
  const upcoming = events.filter((e) => e.status === "upcoming");

  return (
    <main className="bg-paper pt-24 lg:pt-28">
      <section className="px-5 pb-14 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">
            <span className="inline-block h-px w-8 bg-olive/50" aria-hidden="true" />
            Events & walks
          </p>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-7xl">
              Gather. Walk.
              <span className="block text-forest">Discover together.</span>
            </h1>
            <p className="max-w-md text-[17px] leading-[1.9] text-ink-muted">
              Our bird walks and nature gatherings are open, welcoming, and full of small wonders. Find an upcoming event and come along.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-6">
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">Upcoming events</h2>
            <p className="text-[12px] tracking-[0.08em] uppercase text-ink-muted">
              {upcoming.length} {upcoming.length === 1 ? "listing" : "listings"}
            </p>
          </div>

          {upcoming.length === 0 ? (
            <div className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="font-serif text-3xl text-ink sm:text-4xl">New walks are being planned.</p>
                <p className="mt-4 max-w-2xl text-[17px] leading-[1.9] text-ink-muted">
                  There are no confirmed public events listed right now. Follow BirdersTribe on Instagram for the latest announcements, walk details, and community updates.
                </p>
              </div>
              <ButtonLink href={site.instagram} external variant="primary">
                Follow for updates
              </ButtonLink>
            </div>
          ) : (
            <div className="space-y-10">
              {upcoming.map((event) => (
                <article key={event.id} className="grid gap-10 border-t border-line pt-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">BirdersTribe walk / sample listing</p>
                    <h3 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">{event.title}</h3>
                    <p className="mt-5 max-w-md text-[17px] leading-[1.9] text-ink-muted">{event.description}</p>
                  </div>
                  <div>
                    <dl className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                      <div className="flex gap-3">
                        <Calendar className="mt-0.5 h-4 w-4 flex-none text-olive" aria-hidden="true" />
                        <div>
                          <dt className="text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Date</dt>
                          <dd className="mt-1 text-[15px] text-ink">{event.date}</dd>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Clock className="mt-0.5 h-4 w-4 flex-none text-olive" aria-hidden="true" />
                        <div>
                          <dt className="text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Time</dt>
                          <dd className="mt-1 text-[15px] text-ink">{event.time}</dd>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 flex-none text-olive" aria-hidden="true" />
                        <div>
                          <dt className="text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Location</dt>
                          <dd className="mt-1 text-[15px] text-ink">{event.location}</dd>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Users className="mt-0.5 h-4 w-4 flex-none text-olive" aria-hidden="true" />
                        <div>
                          <dt className="text-[10px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Meeting point</dt>
                          <dd className="mt-1 text-[15px] text-ink">{event.meetingPoint}</dd>
                        </div>
                      </div>
                    </dl>
                    <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                      <ButtonLink href={event.registrationUrl || site.instagram} external variant="primary">
                        Register / Enquire
                      </ButtonLink>
                      <p className="text-[13px] text-ink-muted">Final details are confirmed by the organisers.</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-14 flex gap-4 border-t border-line pt-8">
            <Info className="mt-0.5 h-5 w-5 flex-none text-olive" aria-hidden="true" />
            <div>
              <p className="font-medium text-ink">A note about event listings</p>
              <p className="mt-2 max-w-3xl text-[15px] leading-[1.85] text-ink-muted">
                This page is designed to be updated easily. To publish a new walk, add the confirmed details in <code className="rounded bg-paper-warm px-1.5 py-0.5 text-[0.9em]">src/data/events.ts</code>. Only share events that have been verified by BirdersTribe.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
