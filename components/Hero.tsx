import Image from "next/image";

const swatches = [1, 2, 3, 4, 5, 6, 7];

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-[110px] overflow-hidden">
      <div className="max-w-site mx-auto px-8 grid grid-cols-1 md:grid-cols-[1.05fr_0.85fr] gap-14 items-center">
        <div>
          <div className="eyebrow">Creating Style, Inspiring Confidence</div>
          <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[1.04] my-6">
            Your complete <em className="font-serif italic text-gold">fashion</em> &amp; textile
            solution
          </h1>
          <p className="text-[1.05rem] text-ink-soft max-w-[480px] mb-10">
            From premium fabrics and ready-to-wear outfits to embroidery, weaving, stoning, and fashion
            accessories — NewAge Creations Hub brings your fashion ideas to life.
          </p>
          <div className="flex gap-4 flex-wrap mb-14">
            <a
              href="#shop"
              className="px-[30px] py-[15px] rounded-full text-[0.85rem] uppercase font-semibold tracking-wide border border-ink bg-ink text-paper hover:bg-gold hover:border-gold hover:text-ink hover:-translate-y-0.5 transition-all"
            >
              Shop Now
            </a>
            <a
              href="#order"
              className="px-[30px] py-[15px] rounded-full text-[0.85rem] uppercase font-semibold tracking-wide border border-emerald bg-emerald text-white hover:bg-gold hover:border-gold hover:text-ink hover:-translate-y-0.5 transition-all"
            >
              Request a Custom Order
            </a>
            <a
              href="#contact"
              className="px-[30px] py-[15px] rounded-full text-[0.85rem] uppercase font-semibold tracking-wide border border-ink hover:bg-ink hover:text-paper hover:-translate-y-0.5 transition-all"
            >
              Contact Us
            </a>
          </div>
          <div className="flex gap-10 flex-wrap">
            {[
              ["12+", "Years of Craftsmanship"],
              ["4,800+", "Pieces Delivered"],
              ["10", "Fashion & Textile Services"]
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-serif text-[1.9rem] text-gold">{n}</p>
                <p className="text-[0.76rem] uppercase tracking-wide text-ink-soft mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-10 md:mt-0">
          <div className="absolute top-6 -right-2 md:-right-10 bg-gold text-ink px-[60px] py-2 text-[0.72rem] uppercase tracking-wide font-bold rotate-[6deg] shadow-lg z-10">
            Since 2013
          </div>
          <div className="grid grid-cols-3 grid-rows-4 gap-1.5 aspect-[1/1.1] rounded-md overflow-hidden">
            {swatches.map((n, i) => (
              <div
                key={n}
                className={`relative rounded-sm overflow-hidden ${i === 4 ? "col-span-2 row-span-2" : ""}`}
              >
                <Image
                  src={`https://picsum.photos/seed/naf${n}/400/400`}
                  alt=""
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/35" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
