const items = [
  "Ready-to-Wear",
  "Custom Tailoring",
  "Premium Fabrics",
  "Stoning",
  "Embroidery",
  "Industrial Weaving",
  "Sewing Accessories",
  "Hats & Fascinators"
];

export default function Marquee() {
  const loop = [...items, ...items];
  return (
    <div className="border-y border-line bg-ink py-5 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <span
            key={i}
            className="font-serif italic text-[1.15rem] text-paper px-[34px] flex items-center gap-[34px] whitespace-nowrap"
          >
            {item}
            <span className="text-gold not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
