import type { Metadata } from "next";
import { Mail, MapPin, Send } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with BirdersTribe. Join a bird walk, ask a question, or connect with the Chennai birdwatching community.",
};

export default function ContactPage() {
  return (
    <main className="bg-paper pt-24 lg:pt-28">
      <section className="px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 flex items-center gap-4 text-[12px] font-semibold tracking-[0.24em] uppercase text-olive">
            <span className="inline-block h-px w-8 bg-olive/60" aria-hidden="true" />
            Contact
          </p>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-end">
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-7xl">
              Let&apos;s go
              <span className="block text-forest">birding together.</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-ink-muted">
              Have a question, want to join a walk, or looking to collaborate on a nature initiative? We&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-12 border-t border-line pt-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">Get in touch</h2>
            <p className="mt-5 max-w-md leading-8 text-ink-muted">
              The easiest way to reach us is by email or Instagram. We welcome beginners, volunteers, educators, and anyone curious about birds and nature.
            </p>

            <div className="mt-10 space-y-7">
              <a href={`mailto:${site.email}`} className="group flex items-start gap-4">
                <span className="flex h-12 w-12 flex-none items-center justify-center bg-paper-warm text-forest transition-colors group-hover:bg-forest group-hover:text-paper">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Email</p>
                  <p className="mt-1 text-[17px] text-ink group-hover:text-forest">{site.email}</p>
                </div>
              </a>

              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4">
                <span className="flex h-12 w-12 flex-none items-center justify-center bg-paper-warm text-forest transition-colors group-hover:bg-forest group-hover:text-paper">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Instagram</p>
                  <p className="mt-1 text-[17px] text-ink group-hover:text-forest">{site.instagramHandle}</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 flex-none items-center justify-center bg-paper-warm text-forest">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-ink-muted">Location</p>
                  <p className="mt-1 text-[17px] text-ink">{site.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-line pt-8">
              <p className="font-serif text-2xl italic text-forest">“Discover. Observe. Connect. Conserve.”</p>
            </div>
          </div>

          <div className="border-t border-line pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16">
            <h2 className="font-serif text-3xl text-ink">Send a message</h2>
            <p className="mt-3 leading-7 text-ink-muted">
              This form opens your email app with the message pre-filled — simple, direct, and private.
            </p>

            <form action={`mailto:${site.email}`} method="post" encType="text/plain" className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-ink-muted">Your name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-2 w-full border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-ink-muted/50 focus:border-forest focus:outline-none"
                    placeholder="Full name"
                  />
                </label>
                <label className="block">
                  <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-ink-muted">Email address</span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-2 w-full border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-ink-muted/50 focus:border-forest focus:outline-none"
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-ink-muted">I&apos;m interested in</span>
                <select
                  name="interest"
                  className="mt-2 w-full border-b border-line bg-transparent px-0 py-3 text-ink focus:border-forest focus:outline-none"
                  defaultValue="Joining a bird walk"
                >
                  <option>Joining a bird walk</option>
                  <option>Learning about upcoming events</option>
                  <option>Volunteering / collaboration</option>
                  <option>School or community programme</option>
                  <option>General enquiry</option>
                </select>
              </label>
              <label className="block">
                <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-ink-muted">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full resize-y border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-ink-muted/50 focus:border-forest focus:outline-none"
                  placeholder="Tell us a little about what you're looking for..."
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-forest px-7 py-4 text-[13px] font-semibold tracking-[0.18em] uppercase text-[#f6f4ee] transition-colors duration-300 hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
              >
                <span>Send message</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-[13px] leading-6 text-ink-muted">
                By sending, your email client will open a draft addressed to {site.email}.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}


