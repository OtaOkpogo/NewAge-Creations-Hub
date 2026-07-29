"use client";

import { useState } from "react";
import { faqs } from "@/lib/data";
import Reveal from "./Reveal";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28">
      <div className="max-w-[820px] mx-auto px-8">
        <Reveal className="text-center mb-14">
          <div className="eyebrow justify-center">FAQ</div>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] mt-4">Frequently asked questions</h2>
        </Reveal>

        <Reveal>
          {faqs.map((f, i) => (
            <div key={f.q} className="border-b border-line">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center py-6 text-left font-serif text-[1.1rem] font-normal"
              >
                <span>{f.q}</span>
                <span
                  className={`text-gold text-2xl transition-transform ${open === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all"
                style={{ maxHeight: open === i ? "200px" : "0px" }}
              >
                <p className="pb-6 text-ink-soft text-[0.92rem] max-w-[640px]">{f.a}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
