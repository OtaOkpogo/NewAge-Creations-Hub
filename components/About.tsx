import Image from "next/image";
import Reveal from "./Reveal";

const values = [
  {
    num: "01",
    title: "Our Mission",
    body: "To deliver exceptional fashion and textile solutions that combine quality craftsmanship with creative design, for every client and occasion."
  },
  {
    num: "02",
    title: "Our Vision",
    body: "To be the leading fashion and textile hub, recognized for style, reliability, and innovation across every service we offer."
  },
  {
    num: "03",
    title: "Our Values",
    body: "Craftsmanship, integrity, creativity, and dependability guide every stitch, fabric, and finish we deliver."
  },
  {
    num: "04",
    title: "Why Choose Us",
    body: "A full spectrum of services under one roof, personal attention to detail, and a team that treats every order as bespoke."
  }
];

export default function About() {
  return (
    <section id="about" className="py-28">
      <div className="max-w-site mx-auto px-8 grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-16 items-start">
        <Reveal className="relative">
          <div className="absolute -top-6 -left-6 w-[70%] h-[60%] bg-emerald-soft rounded-md -z-10" />
          <div className="relative aspect-[4/5] rounded-md overflow-hidden">
            <Image
              src="https://picsum.photos/seed/nafabout/600/750"
              alt="Inside the NewAge Creations Hub studio"
              fill
              sizes="500px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="eyebrow">About Us</div>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] my-4">
            A one-stop hub for fashion, craft, and confidence
          </h2>
          <p className="text-[1.08rem] text-ink-soft mb-8 max-w-[560px]">
            NewAge Creations Hub is a one-stop fashion and textile hub specializing in premium fashion
            products and professional textile services. We provide quality craftsmanship, exceptional
            customer service, and creative designs for individuals, businesses, schools, churches, and
            organizations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            {values.map((v) => (
              <div key={v.num}>
                <span className="font-serif italic text-gold text-[1.3rem] block mb-1.5">{v.num}</span>
                <h4 className="text-[1.02rem] mb-2 font-medium">{v.title}</h4>
                <p className="text-[0.9rem] text-ink-soft">{v.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
