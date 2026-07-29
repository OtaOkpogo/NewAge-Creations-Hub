"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryFilters, galleryItems, GalleryCategory } from "@/lib/data";
import Reveal from "./Reveal";

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = galleryItems.filter((g) => filter === "all" || g.cat === filter);

  return (
    <section id="gallery" className="py-28 bg-paper-dim">
      <div className="max-w-site mx-auto px-8">
        <Reveal className="mb-14">
          <div className="eyebrow">Portfolio</div>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] mt-4">A closer look at our craft</h2>
        </Reveal>

        <Reveal className="flex gap-2.5 flex-wrap mb-10">
          {galleryFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2.5 rounded-full border text-[0.78rem] uppercase tracking-wide font-semibold transition-colors ${
                filter === f.key
                  ? "bg-ink text-paper border-ink"
                  : "border-line hover:bg-ink hover:text-paper hover:border-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[190px] gap-3.5">
            {visible.map((item, i) => (
              <button
                key={item.img}
                onClick={() => setLightboxIndex(i)}
                className={`relative rounded overflow-hidden group text-left ${item.tall ? "row-span-2" : ""}`}
              >
                <Image src={item.img} alt={item.cap} fill sizes="300px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 px-4 py-3.5 bg-gradient-to-t from-black/70 to-transparent text-white text-[0.8rem] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.cap}
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[900] bg-black/95 flex items-center justify-center p-10"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-7 right-7 w-11 h-11 rounded-full border border-white/30 text-white flex items-center justify-center"
          >
            ✕
          </button>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => ((i as number) - 1 + visible.length) % visible.length);
            }}
            className="absolute left-7 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/30 text-white flex items-center justify-center text-xl"
          >
            ‹
          </button>
          <div className="relative max-w-[90vw] max-h-[82vh] w-[600px] aspect-[4/5]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={visible[lightboxIndex].img}
              alt={visible[lightboxIndex].cap}
              fill
              sizes="600px"
              className="object-contain rounded"
            />
          </div>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => ((i as number) + 1) % visible.length);
            }}
            className="absolute right-7 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/30 text-white flex items-center justify-center text-xl"
          >
            ›
          </button>
          <div className="absolute bottom-8 inset-x-0 text-center font-serif italic text-[#ddd]">
            {visible[lightboxIndex].cap}
          </div>
        </div>
      )}
    </section>
  );
}
