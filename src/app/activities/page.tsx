import type { Metadata } from "next";
import { activities } from "@/data/activities";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Explore BirdersTribe activities — bird walks, nature walks, bird counts, citizen science, awareness programmes, conservation initiatives, and educational sessions in Chennai.",
};

export default function ActivitiesPage() {
  return (
    <main className="bg-paper pt-24 lg:pt-28">
      <section className="px-5 pb-14 pt-14 sm:px-8 sm:pb-18 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">
            <span className="inline-block h-px w-8 bg-olive/50" aria-hidden="true" />
            Our activities
          </p>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-7xl">
              Many ways to step
              <span className="block text-forest">into the wild.</span>
            </h1>
            <p className="max-w-md text-[17px] leading-[1.9] text-ink-muted">
              From guided bird walks to conservation-minded learning, each activity is an invitation to observe more closely and connect more deeply with nature.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-[1400px] border-t border-line">
          {activities.map((activity, index) => (
            <article
              key={activity.slug}
              id={activity.slug}
              className="grid gap-8 border-b border-line py-10 sm:py-12 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16 lg:py-14"
            >
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">
                  {String(index + 1).padStart(2, "0")} / {activity.note}
                </p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-[-0.01em] text-ink sm:text-5xl">
                  {activity.title}
                </h2>
              </div>
              <div className="max-w-2xl">
                <p className="text-[17px] leading-[1.9] text-ink-muted">
                  {activity.description}
                </p>
                <div className="mt-8">
                  <ButtonLink href="/contact" variant="ghost">
                    Enquire about this
                  </ButtonLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper-warm px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">Join a walk</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-ink sm:text-5xl text-balance">
              Curious to experience it for yourself?
            </h2>
            <p className="mt-6 text-[17px] leading-[1.9] text-ink-muted">
              Whether you&apos;re a beginner or a seasoned birder, there&apos;s a place for you in the tribe. Reach out and we&apos;ll help you get started.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href="/events" variant="primary">See upcoming events</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">Get in touch</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
