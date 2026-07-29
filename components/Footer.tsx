const quickLinks = [
  { href: "#about", label: "About Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#shop", label: "Shop" },
  { href: "#order", label: "Custom Order" },
  { href: "#blog", label: "Journal" }
];

const serviceLinks = [
  "Ready-to-Wear",
  "Custom Tailoring",
  "Embroidery",
  "Stoning",
  "Bulk Orders"
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75 pt-20 mt-20">
      <div className="max-w-site mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 pb-14 border-b border-white/10">
          <div>
            <div className="text-white font-serif text-2xl mb-4">NewAge Creations Hub</div>
            <p className="text-[0.9rem] leading-relaxed max-w-[280px]">
              A one-stop fashion and textile hub delivering quality craftsmanship, creative design, and
              exceptional service. Creating style, inspiring confidence.
            </p>
          </div>

          <div>
            <h5 className="text-white text-[0.85rem] uppercase tracking-wide mb-5">Quick Links</h5>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[0.88rem] hover:text-gold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white text-[0.85rem] uppercase tracking-wide mb-5">Services</h5>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-[0.88rem] hover:text-gold transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white text-[0.85rem] uppercase tracking-wide mb-5">Contact</h5>
            <ul className="flex flex-col gap-3 text-[0.88rem]">
              <li>14 Adeola Street, Ikeja, Lagos</li>
              <li>+234 803 000 0000</li>
              <li>hello@newagecreationshub.com</li>
            </ul>
            <div className="flex gap-3 mt-5">
              {["IG", "FB", "TT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center py-6 text-[0.8rem] flex-wrap gap-3.5">
          <p>© 2026 NewAge Creations Hub. All Rights Reserved. Creating Style, Inspiring Confidence.</p>
          <p>Design prototype — built for concept review.</p>
        </div>
      </div>
    </footer>
  );
}
