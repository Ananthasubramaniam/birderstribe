"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages, type GalleryImage } from "@/data/gallery";

const categories = ["All", "Birds", "Wetlands", "Forests", "Nature Walks", "Community", "Conservation"] as const;

export function GalleryClient() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = active === "All" ? galleryImages : galleryImages.filter((g) => g.category === active);
  const count = filtered.length;

  const openAt = (img: GalleryImage) => {
    const idx = filtered.findIndex((g) => g.src === img.src && g.alt === img.alt);
    setLightbox(idx >= 0 ? idx : 0);
  };
  const close = () => setLightbox(null);
  const showPrev = () => setLightbox((i) => (i === null ? null : (i - 1 + count) % count));
  const showNext = () => setLightbox((i) => (i === null ? null : (i + 1) % count));

  const current = lightbox !== null ? filtered[lightbox] : null;

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? null : (i - 1 + count) % count));
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? null : (i + 1) % count));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, count]);

  return (
    <main className="bg-paper pt-24 lg:pt-28">
      <section className="px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] uppercase text-olive">
            <span className="inline-block h-px w-8 bg-olive/50" aria-hidden="true" />
            The gallery
          </p>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.03em] text-ink text-balance sm:text-6xl lg:text-7xl">
              The beauty of
              <span className="block text-forest">paying attention.</span>
            </h1>
            <p className="max-w-md text-[17px] leading-[1.9] text-ink-muted">
              A place for authentic photographs from BirdersTribe walks and community moments, gathered over time.
            </p>
          </div>

          {filtered.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-b border-line pb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActive(cat);
                    setLightbox(null);
                  }}
                  className={`pb-2 text-[13px] tracking-[0.08em] transition-colors ${
                    active === cat
                      ? "border-b border-forest font-semibold text-forest"
                      : "text-ink-muted hover:text-ink"
                  }`}
                  aria-pressed={active === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          {filtered.length > 0 ? (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
              {filtered.map((img) => (
                <button
                  key={img.src + img.alt}
                  type="button"
                  onClick={() => openAt(img)}
                  className="group relative mb-5 block w-full overflow-hidden bg-sand text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
                  aria-label={`Open image: ${img.alt}`}
                >
                  <div className={img.aspect === "portrait" ? "aspect-[3/4]" : img.aspect === "square" ? "aspect-square" : "aspect-[4/3]"}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#182219]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#d7dfcf]">{img.category}</p>
                    {img.caption ? <p className="mt-1 font-serif text-xl text-[#f6f4ee]">{img.caption}</p> : null}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="border-t border-line pt-10">
              <div className="grid gap-10 lg:grid-cols-[0.45fr_0.55fr] lg:gap-20">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-olive">Field notes</p>
                  <p className="mt-6 font-serif text-[2rem] leading-[1.25] tracking-[-0.01em] text-ink sm:text-[2.5rem]">
                    Photographs from the field will be collected here.
                  </p>
                </div>
                <div className="lg:pt-10">
                  <p className="max-w-md text-[17px] leading-[1.9] text-ink-muted">
                    This space is reserved for authentic moments from BirdersTribe walks, gatherings, and time outdoors.
                    As the community documents its journeys, the gallery will grow naturally.
                  </p>
                  <p className="mt-8 text-[12px] leading-[1.8] text-ink-muted/80">
                    To add photographs, place image files in <code className="rounded bg-paper-warm px-1.5 py-0.5 text-[0.9em]">public/images</code> and add their details in <code className="rounded bg-paper-warm px-1.5 py-0.5 text-[0.9em]">src/data/gallery.ts</code>.
                  </p>
                  <p className="mt-10 text-[11px] tracking-[0.18em] uppercase text-olive">Chennai, Tamil Nadu</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {current && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1a211a]/92 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center text-white/80 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            className="absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/80 hover:text-white sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="relative flex max-h-full w-full max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[72svh] w-full">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-5 text-center">
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#c9d4b8]">{current.category}</p>
              {current.caption ? <p className="mt-2 font-serif text-2xl text-[#f6f4ee]">{current.caption}</p> : null}
              <p className="mt-1 text-[13px] text-[#d7ddd0]/70">{lightbox! + 1} / {filtered.length}</p>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            className="absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white/80 hover:text-white sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </main>
  );
}
