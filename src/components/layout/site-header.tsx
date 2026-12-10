"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { navLinks, site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const solid = scrolled || open || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-paper/98 border-b border-line/70" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-10">
        <Link href="/" className="relative z-10 flex flex-col leading-none" aria-label="BirdersTribe home">
          <span
            className={`font-serif text-[28px] font-semibold tracking-[-0.01em] sm:text-[32px] ${
              solid ? "text-forest-deep" : "text-[#f7f4ee]"
            }`}
          >
            Birders<span className={solid ? "text-olive" : "text-[#d8dfcc]"}>Tribe</span>
          </span>
          <span
            className={`mt-1.5 text-[10px] font-semibold tracking-[0.28em] uppercase ${
              solid ? "text-ink-muted" : "text-[#e4eadb]/80"
            }`}
          >
            Chennai
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[12px] font-medium tracking-[0.16em] uppercase transition-colors duration-200 ${
                  solid
                    ? active ? "text-forest" : "text-ink/70 hover:text-forest"
                    : active ? "text-white" : "text-[#f0f2ea]/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-3 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 ${
              solid ? "text-forest hover:text-forest-deep" : "text-[#f3f5ee] hover:text-white"
            }`}
          >
            <InstagramIcon className="h-4 w-4" />
            <span className="border-b border-current/40 pb-0.5">Instagram</span>
          </a>
        </nav>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
            solid ? "text-ink" : "text-white"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-line/70 bg-paper transition-all duration-300 lg:hidden ${
          open ? "max-h-[32rem]" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] flex-col px-5 py-6 sm:px-8" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`border-b border-line/70 py-4 text-[12px] font-medium tracking-[0.16em] uppercase ${
                pathname === link.href ? "text-forest" : "text-ink/75"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] uppercase text-forest"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow on Instagram
          </a>
        </nav>
      </div>
    </header>
  );
}
