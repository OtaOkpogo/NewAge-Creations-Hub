import Image from "next/image";
import { blogPosts } from "@/lib/data";
import Reveal from "./Reveal";

export default function Blog() {
  return (
    <section id="blog" className="py-28 bg-paper-dim">
      <div className="max-w-site mx-auto px-8">
        <Reveal className="mb-14">
          <div className="eyebrow">The Journal</div>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] mt-4">Fashion notes &amp; care tips</h2>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((b) => (
              <article key={b.title}>
                <div className="relative aspect-[16/11] rounded-md overflow-hidden mb-5">
                  <Image src={b.img} alt={b.title} fill sizes="360px" className="object-cover" />
                </div>
                <span className="text-[0.72rem] uppercase tracking-wide text-emerald font-bold">{b.tag}</span>
                <h4 className="text-[1.15rem] my-3 font-serif font-normal">{b.title}</h4>
                <p className="text-[0.88rem] text-ink-soft">{b.excerpt}</p>
                <div className="mt-4 text-[0.76rem] text-ink-soft">{b.meta}</div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
