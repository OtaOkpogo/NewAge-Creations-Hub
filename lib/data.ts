export const services = [
  {
    code: "RW",
    title: "Ready-to-Wear Outfits",
    desc: "Curated, occasion-ready pieces cut and finished to a premium standard.",
  },
  {
    code: "CT",
    title: "Custom Clothing & Tailoring",
    desc: "Made-to-measure design and tailoring for a fit that's entirely yours.",
  },
  {
    code: "FB",
    title: "All Types of Fabrics",
    desc: "An extensive selection of quality fabrics sourced for texture, drape, and durability.",
  },
  {
    code: "ST",
    title: "Professional Stoning",
    desc: "Precision stone and bead work that adds sparkle and structure to any garment.",
  },
  {
    code: "EM",
    title: "Custom Embroidery",
    desc: "Hand and machine embroidery for logos, motifs, and personal signatures.",
  },
  {
    code: "IW",
    title: "Industrial Weaving",
    desc: "Large-scale weaving services for uniforms, institutions, and bulk textile needs.",
  },
  {
    code: "SA",
    title: "Sewing Accessories",
    desc: "Threads, trims, and notions to complete every tailoring project.",
  },
  {
    code: "HF",
    title: "Hats & Fascinators",
    desc: "Statement headpieces handcrafted for weddings, church, and formal events.",
  },
  {
    code: "FC",
    title: "Fashion Consultation",
    desc: "One-on-one styling guidance to help you define and refine your look.",
  },
  {
    code: "BC",
    title: "Bulk & Corporate Orders",
    desc: "Reliable production at scale for schools, churches, and organizations.",
  },
];

export type GalleryCategory =
  | "rtw"
  | "fabric"
  | "embroidery"
  | "stoning"
  | "hats"
  | "weaving"
  | "custom";

export const galleryFilters: { key: GalleryCategory | "all"; label: string }[] =
  [
    { key: "all", label: "All" },
    { key: "rtw", label: "Ready-to-Wear" },
    { key: "fabric", label: "Fabrics" },
    { key: "embroidery", label: "Embroidery" },
    { key: "stoning", label: "Stoning" },
    { key: "hats", label: "Hats & Fascinators" },
    { key: "weaving", label: "Weaving" },
    { key: "custom", label: "Custom Designs" },
  ];

export const galleryItems: {
  cat: GalleryCategory;
  img: string;
  cap: string;
  tall?: boolean;
}[] = [
  {
    cat: "rtw",
    img: "https://picsum.photos/seed/g1/500/650",
    cap: "Ready-to-Wear — Occasion Set",
    tall: true,
  },
  {
    cat: "fabric",
    img: "https://picsum.photos/seed/g2/500/400",
    cap: "Fabric Selection — Ankara",
  },
  {
    cat: "embroidery",
    img: "https://picsum.photos/seed/g3/500/400",
    cap: "Embroidery — Floral Panel",
  },
  {
    cat: "stoning",
    img: "https://picsum.photos/seed/g4/500/650",
    cap: "Stoning — Bridal Bodice",
    tall: true,
  },
  {
    cat: "hats",
    img: "https://picsum.photos/seed/g5/500/400",
    cap: "Fascinator — Ivory Silk",
  },
  {
    cat: "weaving",
    img: "https://picsum.photos/seed/g6/500/400",
    cap: "Industrial Weaving — Loom Detail",
  },
  {
    cat: "custom",
    img: "https://picsum.photos/seed/g7/500/400",
    cap: "Custom Design — Editorial Gown",
  },
  {
    cat: "rtw",
    img: "https://picsum.photos/seed/g8/500/400",
    cap: "Ready-to-Wear — Kaftan",
  },
  {
    cat: "fabric",
    img: "https://picsum.photos/seed/g9/500/650",
    cap: "Fabric — Aso-Oke Weave",
    tall: true,
  },
  {
    cat: "embroidery",
    img: "https://picsum.photos/seed/g10/500/400",
    cap: "Embroidery — Monogram",
  },
  {
    cat: "custom",
    img: "https://picsum.photos/seed/g11/500/400",
    cap: "Custom Design — Suiting",
  },
  {
    cat: "hats",
    img: "https://picsum.photos/seed/g12/500/400",
    cap: "Hat — Structured Wide Brim",
  },
];

export const products = [
  {
    id: "p1",
    name: "Emerald Aso-Oke Gown",
    cat: "Ready-to-Wear",
    price: "₦145,000",
    priceValue: 145000,
    img: "https://picsum.photos/seed/p1/400/520",
    badge: "Best Seller",
  },
  {
    id: "p2",
    name: "Gold Stoned Bridal Bodice",
    cat: "Custom",
    price: "₦280,000",
    priceValue: 280000,
    img: "https://picsum.photos/seed/p2/400/520",
    badge: "New",
  },
  {
    id: "p3",
    name: "Ivory Lace Kaftan",
    cat: "Ready-to-Wear",
    price: "₦98,000",
    priceValue: 98000,
    img: "https://picsum.photos/seed/p3/400/520",
  },
  {
    id: "p4",
    name: "Hand-Embroidered Agbada",
    cat: "Custom",
    price: "₦210,000",
    priceValue: 210000,
    img: "https://picsum.photos/seed/p4/400/520",
    badge: "Best Seller",
  },
  {
    id: "p5",
    name: "Structured Wide-Brim Hat",
    cat: "Accessories",
    price: "₦38,000",
    priceValue: 38000,
    img: "https://picsum.photos/seed/p5/400/520",
  },
  {
    id: "p6",
    name: "Ankara Print Bundle (5yds)",
    cat: "Fabrics",
    price: "₦42,000",
    priceValue: 42000,
    img: "https://picsum.photos/seed/p6/400/520",
    badge: "New",
  },
  {
    id: "p7",
    name: "Silk Fascinator — Blush",
    cat: "Accessories",
    price: "₦25,000",
    priceValue: 25000,
    img: "https://picsum.photos/seed/p7/400/520",
  },
  {
    id: "p8",
    name: "Tailored Corporate Suit",
    cat: "Custom",
    price: "₦165,000",
    priceValue: 165000,
    img: "https://picsum.photos/seed/p8/400/520",
  },
];

export const testimonials = [
  {
    quote:
      "The stoning work on my Traditional marriage gown was breathtaking. Every detail was exactly what I imagined, and the fit was perfect.",
    name: "Glory Saviour.",
    role: "Registered Nurse",
    avatar: "https://picsum.photos/seed/t1/100/100",
  },
  {
    quote:
      "We ordered uniforms for our entire school in bulk. The weaving quality and turnaround time were outstanding.",
    name: "Mr. Asuquo Ekpenyong .",
    role: "School Administrator",
    avatar: "https://picsum.photos/seed/t2/100/100",
  },
  {
    quote:
      "The custom embroidery on my gown was elegant and precise. Highly recommended team.",
    name: "Ndubuisi Susan",
    role: "Farm Manager",
    avatar: "https://picsum.photos/seed/t3/100/100",
  },
];

export const blogPosts = [
  {
    tag: "Style Inspiration",
    title: "5 Ankara pairings for the new season",
    excerpt:
      "How to mix prints and silhouettes without overwhelming your look.",
    meta: "6 min read",
    img: "https://picsum.photos/seed/blog1/500/340",
  },
  {
    tag: "Fabric Care",
    title: "Keeping lace and embroidery pristine",
    excerpt:
      "Simple washing and storage habits that protect delicate detailing.",
    meta: "4 min read",
    img: "https://picsum.photos/seed/blog2/500/340",
  },
  {
    tag: "Event Dressing",
    title: "What to wear to a traditional wedding",
    excerpt:
      "A guide to picking fabric, color, and accessories for the occasion.",
    meta: "5 min read",
    img: "https://picsum.photos/seed/blog3/500/340",
  },
];

export const faqs = [
  {
    q: "How long does a custom order take?",
    a: "Most custom pieces are completed within 2–4 weeks depending on complexity, embroidery, and stoning detail. Rush orders can be discussed on request.",
  },
  {
    q: "Do you handle bulk and corporate orders?",
    a: "Yes — we regularly produce uniforms and outfits in bulk for schools, churches, and organizations, with dedicated timelines and pricing.",
  },
  {
    q: "Can I supply my own fabric?",
    a: "Absolutely. You're welcome to bring your own fabric, or choose from our in-house selection during consultation.",
  },
  {
    q: "Do you offer fashion consultations?",
    a: "Yes, we offer one-on-one styling sessions to help you plan outfits for specific events or build a personal wardrobe direction.",
  },
  {
    q: "What payment and delivery options are available?",
    a: "We accept bank transfer and card payment, with pickup or delivery options available depending on your location.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#shop", label: "Shop" },
  { href: "#order", label: "Custom Order" },
  { href: "#blog", label: "Journal" },
  { href: "#contact", label: "Contact" },
];
