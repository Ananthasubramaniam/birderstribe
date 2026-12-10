import Image from "next/image";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about BirdersTribe — a Chennai-based community for birdwatching, nature exploration, and conservation-minded action.",
};

const values = [
  {
    title: "Curiosity",
    text: "We believe every person can learn to see more. A single question on a walk can open a whole new way of noticing the world.",
  },
  {
    title: "Community",
    text: "Birding is richer when shared. We create welcoming spaces where beginners and experienced nature lovers learn alongside each other.",
  },
  {
    title: "Care",
    text: "We observe with respect. Responsible birding means protecting the birds, habitats, and people that make every place alive.",
  },
];

const founders = [
  {
    src: "/images/founder.jpeg",
    alt: "Founder of BirdersTribe",
  },
  {
    src: "/images/founder2.jpeg",
    alt: "Founder of BirdersTribe",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-paper pt-24 lg:pt-28">
      <section className="px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">
            <span className="inline-block h-px w-8 bg-olive/50" aria-hidden="true" />
            About BirdersTribe
          </p>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end lg:gap-16">
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-7xl">
              Born from a love for birds,
              <span className="block text-forest">built for community.</span>
            </h1>
            <p className="max-w-md text-[17px] leading-[1.9] text-ink-muted">
              A Chennai-based community bringing people closer to birds, nature, and the habit of paying attention.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-warm px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.45fr_0.55fr] lg:gap-20">
          <SectionHeading
            eyebrow="Our story"
            title="It starts with noticing."
            description="A bird on a wire. A call from a tree you’ve passed a hundred times. The moment you stop and really look, the world feels bigger."
          />
          <div className="space-y-6 text-[17px] leading-[1.9] text-ink-muted">
            <p>
              BirdersTribe grew from a simple idea: birding becomes more meaningful when it’s shared.
              What begins as spotting a bird often becomes something deeper — a curiosity about habitats,
              seasons, and the fragile web of life that connects us all.
            </p>
            <p>
              Based in Chennai, we bring people into parks, wetlands, and green neighbourhoods to
              observe birds in their natural surroundings. Our walks are unhurried and welcoming.
              You don’t need expensive gear or prior knowledge — just the willingness to pay attention.
            </p>
            <p>
              Over time, we’ve seen how a morning walk can change the way people see their city.
              Familiar places feel new. Everyday sounds gain meaning. And the desire to protect
              what we love grows naturally.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div className="grid gap-6 sm:grid-cols-2">
              {founders.map((founder, index) => (
                <figure key={founder.src}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <Image
                      src={founder.src}
                      alt={founder.alt}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </figure>
              ))}
              <figcaption className="flex items-baseline justify-between gap-6 text-[12px] tracking-[0.04em] text-ink-muted sm:col-span-2">
                <span className="font-serif text-[17px] italic text-forest">The founders, BirdersTribe</span>
                <span className="shrink-0 text-[10px] uppercase tracking-[0.18em] text-olive">Chennai</span>
              </figcaption>
            </div>

            <div className="flex flex-col justify-center">
              <p className="mb-6 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">
                <span className="inline-block h-px w-7 bg-olive/50" aria-hidden="true" />
                About the founders
              </p>
              <h2 className="font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl text-balance">
                A quiet belief that nature belongs to everyone.
              </h2>
              <div className="mt-8 space-y-6 text-[17px] leading-[1.9] text-ink-muted">
                <p>
                  BirdersTribe began with a simple conviction: that the joy of noticing a bird, learning its name,
                  and understanding its world should be open to anyone. What started as a personal love for birding
                  grew into a community invitation.
                </p>
                <p>
                  At the heart of BirdersTribe is the belief that birding is more than a hobby. It is a way of
                  paying attention — to habitats, to seasons, and to the living world we share. That belief shapes
                  every walk, every conversation, and every effort to bring people closer to nature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="border-t border-line pt-8">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-olive">Our vision</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ink">A city that knows its birds.</h2>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.9] text-ink-muted">
              We imagine a Chennai where people recognise the life around them — where wetlands,
              trees, and urban green spaces are valued as homes, not just backdrops. A community
              that sees nature not as something distant, but as something we live alongside every day.
            </p>
          </div>
          <div className="border-t border-line pt-8">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-olive">Our mission</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ink">Explore. Learn. Protect.</h2>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.9] text-ink-muted">
              We create accessible experiences that help people connect with birds and nature through
              walks, learning, and community participation. By nurturing awareness and respect, we
              encourage everyday actions that support biodiversity and conservation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-forest-deep px-5 py-20 text-[#eef2e8] sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="What guides us"
            title="Simple values, lived outdoors."
            description="The way we bird reflects what we believe — patience, kindness, and a sense of responsibility to the natural world."
            light
          />
          <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-12">
            {values.map((v, i) => (
              <div key={v.title}>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#c9d4b8]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[#f6f4ee]">{v.title}</h3>
                <p className="mt-4 leading-7 text-[#dbe2d3]">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.45fr_0.55fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Responsible birding"
              title="The best sighting is one that leaves no trace."
              description="We believe enjoying nature comes with responsibility. Our approach is gentle, mindful, and grounded in respect for wildlife and habitats."
            />
          </div>
          <ul className="space-y-5 text-[17px] leading-[1.9] text-ink-muted lg:pt-12">
            {[
              "Observe from a distance and avoid disturbing birds or nests.",
              "Keep noise low and let the landscape set the pace.",
              "Respect habitats — stay mindful of trails, plants, and shared spaces.",
              "Leave places as we found them, or better.",
              "Make room for everyone to learn, regardless of experience.",
            ].map((item) => (
              <li key={item} className="flex gap-4 border-t border-line pt-5 first:border-t-0 first:pt-0">
                <span className="mt-3 h-px w-5 flex-none bg-olive" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
