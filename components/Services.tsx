import { services } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="py-28">
      <div className="max-w-site mx-auto px-8">
        <Reveal className="flex justify-between items-end gap-8 flex-wrap mb-14">
          <div>
            <div className="eyebrow">What We Offer</div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] mt-4">
              Services built around your style
            </h2>
          </div>
          <p className="text-[1.08rem] text-ink-soft max-w-[380px]">
            Ten disciplines, one workshop — everything you need to bring an idea from fabric to finished
            garment.
          </p>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line">
            {services.map((s) => (
              <div key={s.code} className="bg-paper hover:bg-paper-dim transition-colors p-9">
                <div className="w-11 h-11 rounded-full bg-emerald-soft text-emerald flex items-center justify-center font-serif text-lg mb-6">
                  {s.code}
                </div>
                <h4 className="text-[1.06rem] mb-2.5 font-medium">{s.title}</h4>
                <p className="text-[0.87rem] text-ink-soft">{s.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
