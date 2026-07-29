"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5500);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[index];

  return (
    <section className="py-28">
      <div className="max-w-site mx-auto px-8">
        <Reveal className="text-center mb-14">
          <div className="eyebrow justify-center">Testimonials</div>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] mt-4">Loved by our clients</h2>
        </Reveal>

        <Reveal className="max-w-[760px] mx-auto text-center">
          <div className="text-gold text-[1.1rem] tracking-[3px] mb-6">★★★★★</div>
          <p className="font-serif italic text-[1.5rem] leading-normal mb-8">&ldquo;{t.quote}&rdquo;</p>
          <div className="flex items-center justify-center gap-3.5">
            <div className="relative w-[46px] h-[46px] rounded-full overflow-hidden">
              <Image src={t.avatar} alt={t.name} fill sizes="46px" className="object-cover" />
            </div>
            <div className="text-left">
              <h5 className="text-[0.95rem] font-medium">{t.name}</h5>
              <span className="text-[0.78rem] text-ink-soft">{t.role}</span>
            </div>
          </div>

          <div className="flex justify-center gap-2.5 mt-9">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-[22px] bg-gold" : "w-2 bg-line"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
