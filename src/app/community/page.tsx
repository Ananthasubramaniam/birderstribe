import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the BirdersTribe community in Chennai. Whether you're a beginner, birdwatcher, photographer, or nature enthusiast — there's a place for you.",
};

const audiences = [
  {
    title: "New to birding",
    text: "You don't need binoculars, a camera, or a checklist to begin. Come with curiosity — we'll help you notice the rest.",
  },
  {
    title: "Seasoned birdwatchers",
    text: "Share sightings, learn from others, and enjoy the simple pleasure of being out in the field with people who get it.",
  },
  {
    title: "Nature photographers",
    text: "Find inspiration in Chennai's birds and landscapes, and practice photography that respects the life you're documenting.",
  },
  {
    title: "Nature lovers",
    text: "If green spaces, quiet mornings, and the outdoors matter to you, you'll feel right at home with the tribe.",
  },
];

const steps = [
  {
    number: "01",
    title: "Follow along",
    text: "Follow @birderstribe on Instagram to see walk announcements, nature moments, and community updates.",
  },
  {
    number: "02",
    title: "Say hello",
    text: "Send a message or email to let us know you'd like to join. No experience needed — just an interest in nature.",
  },
  {
    number: "03",
    title: "Join a walk",
    text: "Show up, slow down, and look around. The best way to become part of BirdersTribe is to experience it outdoors.",
  },
];

export default function CommunityPage() {
  return (
    <main className="bg-paper pt-24 lg:pt-28">
      <section className="px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">
            <span className="inline-block h-px w-8 bg-olive/50" aria-hidden="true" />
            The community
          </p>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end lg:gap-16">
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-7xl">
              Find your flock.
            </h1>
            <div>
              <p className="max-w-md text-[17px] leading-[1.9] text-ink-muted">
                BirdersTribe is a welcoming space for anyone drawn to birds and the natural world.
                Whether you&apos;re taking your first walk or have been birding for years, you belong here.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4">
                <ButtonLink href={site.instagram} external variant="primary">
                  Join us on Instagram
                </ButtonLink>
                <ButtonLink href={`mailto:${site.email}`} external variant="ghost">
                  Email us
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-warm px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:items-start">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src="/images/rajasthan.jpeg"
                  alt="BirdersTribe group on a nature trip in Rajasthan"
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-6 text-[12px] tracking-[0.04em] text-ink-muted">
                <span className="font-serif text-[17px] italic text-forest">Together on the trail.</span>
                <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-olive">Rajasthan trip, BirdersTribe</span>
              </figcaption>
            </figure>
            <div className="lg:pt-8">
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">A shared journey</p>
              <h2 className="mt-5 font-serif text-4xl leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl text-balance">
                The best sightings are the ones we share.
              </h2>
              <p className="mt-6 max-w-md text-[17px] leading-[1.9] text-ink-muted">
                BirdersTribe is built on shared mornings, patient walks, and the simple joy of discovering nature
                together. From local outings in Chennai to journeys farther afield, the community grows with every
                person who comes along.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="Everyone is welcome"
            title="A place for every kind of nature lover."
            description="BirdersTribe is made richer by different perspectives — the quiet observer, the curious beginner, the patient photographer, and the person discovering something new."
          />
          <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 xl:grid-cols-4">
            {audiences.map((a, i) => (
              <div key={a.title}>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-[1.75rem] leading-tight text-ink">{a.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.85] text-ink-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-warm px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.45fr_0.55fr] lg:gap-20">
          <SectionHeading
            eyebrow="How to join"
            title="Getting started is simple."
            description="No forms, no fees to worry about here — just a genuine invitation to step outside with us."
          />
          <div className="space-y-0">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-6 border-b border-line py-8 first:pt-0 last:border-b-0 last:pb-0">
                <span className="font-serif text-3xl text-moss">{step.number}</span>
                <div>
                  <h3 className="font-serif text-2xl text-ink">{step.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.85] text-ink-muted">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-deep px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#c9d4b8]">Stay connected</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#f6f4ee] sm:text-5xl text-balance">
              The conversation continues online.
            </h2>
            <p className="mt-6 text-[17px] leading-[1.9] text-[#dbe2d3]">
              Follow BirdersTribe on Instagram for walk updates, community moments, and announcements. It&apos;s the best way to stay close to the tribe.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-white/35 px-7 py-4 text-[13px] font-semibold tracking-[0.16em] uppercase text-white transition-colors duration-300 hover:bg-white hover:text-forest-deep"
            >
              <InstagramIcon className="h-4 w-4" />
              {site.instagramHandle}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-2 py-4 text-[13px] font-semibold tracking-[0.16em] uppercase text-[#dbe2d3] transition-colors hover:text-white"
            >
              Facebook Group
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

