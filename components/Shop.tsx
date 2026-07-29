"use client";

import { useState } from "react";
import Image from "next/image";
import { products } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import Reveal from "./Reveal";

export default function Shop() {
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const { addItem } = useCart();

  const toggleWishlist = (name: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  return (
    <section id="shop" className="py-28">
      <div className="max-w-site mx-auto px-8">
        <Reveal className="flex justify-between items-end gap-8 flex-wrap mb-14">
          <div>
            <div className="eyebrow">Online Catalog</div>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] mt-4">Shop the collection</h2>
          </div>
          <div className="flex gap-2.5">
            {["Featured", "New Arrivals", "Best Sellers"].map((t, i) => (
              <button
                key={t}
                className={`px-5 py-2.5 rounded-full border text-[0.78rem] uppercase tracking-wide font-semibold ${
                  i === 0 ? "bg-ink text-paper border-ink" : "border-line hover:bg-ink hover:text-paper hover:border-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="flex gap-3.5 flex-wrap items-center mb-10">
          <div className="flex-1 min-w-[220px] flex items-center gap-2.5 border border-line rounded-full px-5 py-2.5">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products…"
              className="flex-1 bg-transparent outline-none text-ink placeholder:text-ink-soft"
            />
          </div>
          <select className="border border-line rounded-full px-5 py-2.5 text-[0.85rem] bg-transparent">
            <option>All Categories</option>
            <option>Ready-to-Wear</option>
            <option>Fabrics</option>
            <option>Accessories</option>
            <option>Headwear</option>
          </select>
          <select className="border border-line rounded-full px-5 py-2.5 text-[0.85rem] bg-transparent">
            <option>Sort by: Popular</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest</option>
          </select>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-paper-dim rounded-md overflow-hidden">
                <div className="relative aspect-[3/4]">
                  <Image src={p.img} alt={p.name} fill sizes="280px" className="object-cover" />
                  {p.badge && (
                    <span className="absolute top-3.5 left-3.5 bg-gold text-ink text-[0.65rem] uppercase font-bold tracking-wide px-3 py-1.5 rounded-full">
                      {p.badge}
                    </span>
                  )}
                  <button
                    aria-label="Add to wishlist"
                    onClick={() => toggleWishlist(p.name)}
                    className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-paper/90 flex items-center justify-center"
                  >
                    {wishlist.has(p.name) ? "♥" : "♡"}
                  </button>
                </div>
                <div className="p-4">
                  <span className="text-[0.75rem] uppercase tracking-wide text-ink-soft block mb-2.5">
                    {p.cat}
                  </span>
                  <h4 className="text-[0.98rem] mb-1.5 font-medium">{p.name}</h4>
                  <div className="flex justify-between items-center mt-2">
                    <span className="font-serif text-[1.15rem] text-gold">{p.price}</span>
                    <button
                      aria-label={`Add ${p.name} to cart`}
                      onClick={() =>
                        addItem({ id: p.id, name: p.name, price: p.priceValue, img: p.img })
                      }
                      className="w-9 h-9 rounded-full border border-ink flex items-center justify-center hover:bg-ink hover:text-paper transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
