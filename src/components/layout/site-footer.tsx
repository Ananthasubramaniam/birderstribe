import Link from "next/link";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { navLinks, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-[#e7ebe1]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-14 border-b border-white/15 pb-14 lg:grid-cols-[1.1fr_0.5fr_0.6fr_0.8fr] lg:gap-10">
          <div className="max-w-md">
            <p className="font-serif text-4xl tracking-[-0.01em] text-[#f6f4ee]">
              Birders<span className="text-[#c9d4b8]">Tribe</span>
            </p>
            <p className="mt-5 text-[17px] leading-8 text-[#d7ddd0]">
              A Chennai-based community for birdwatching, nature exploration, and conservation-minded living. 
              We believe every walk can deepen the way we see the natural world.
            </p>
            <p className="mt-8 font-serif text-2xl italic text-[#c9d4b8]">
              “Discover. Observe. Connect. Conserve.”
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#c9d4b8]">Explore</p>
            <ul className="mt-6 space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[15px] text-[#e7ebe1]/85 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#c9d4b8]">Community</p>
            <ul className="mt-6 space-y-3.5">
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] text-[#e7ebe1]/85 transition-colors hover:text-white">
                  Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[15px] text-[#e7ebe1]/85 transition-colors hover:text-white">
                  Facebook Group <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link href="/events" className="text-[15px] text-[#e7ebe1]/85 transition-colors hover:text-white">
                  Upcoming Walks
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#c9d4b8]">Get in touch</p>
            <ul className="mt-6 space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 text-[15px] text-[#e7ebe1]/85 transition-colors hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 flex-none text-[#c9d4b8]" aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-[15px] text-[#e7ebe1]/85">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-[#c9d4b8]" aria-hidden="true" />
                <span>{site.location}</span>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-[15px] text-[#e7ebe1]/85 transition-colors hover:text-white">
                  <InstagramIcon className="mt-0.5 h-4 w-4 flex-none text-[#c9d4b8]" />
                  <span>{site.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[13px] text-[#d7ddd0]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 BirdersTribe. All rights reserved.</p>
          <p className="tracking-[0.04em]">Made with care for nature & community.</p>
        </div>
      </div>
    </footer>
  );
}

