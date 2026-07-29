"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const { count, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[500] backdrop-blur-md transition-all bg-paper/90 ${
          scrolled ? "border-b border-line shadow-[0_4px_24px_rgba(0,0,0,0.05)]" : "border-b border-transparent"
        }`}
      >
        <nav className="max-w-site mx-auto flex items-center justify-between px-8 py-5">
          <a href="#home" className="font-serif text-[1.35rem] leading-tight flex flex-col">
            NewAge Creations
            <span className="font-sans text-[0.55rem] tracking-[0.25em] uppercase text-gold font-bold mt-[3px]">
              Fashion &amp; Textile Hub
            </span>
          </a>

          <div className="hidden md:flex gap-9 items-center">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.82rem] uppercase tracking-wide font-semibold relative py-1 hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              aria-label="Open cart"
              onClick={open}
              className="relative w-[38px] h-[38px] rounded-full border border-line flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
            >
              🛍
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-gold text-ink text-[0.65rem] font-bold flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <button
              aria-label="Toggle dark mode"
              onClick={() => setDark((d) => !d)}
              className="w-[38px] h-[38px] rounded-full border border-line flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
            >
              ◐
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-[22px] py-[11px] rounded-full text-[0.85rem] uppercase font-semibold tracking-wide bg-ink text-paper hover:bg-gold hover:text-ink transition-all"
            >
              Get in Touch
            </a>
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen(true)}
              className="md:hidden w-[38px] h-[38px] flex flex-col gap-[5px] items-center justify-center"
            >
              <span className="w-5 h-[1.5px] bg-ink" />
              <span className="w-5 h-[1.5px] bg-ink" />
              <span className="w-5 h-[1.5px] bg-ink" />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[480] bg-paper flex flex-col items-center justify-center gap-7 md:hidden">
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-2xl"
          >
            ✕
          </button>
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-2xl"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
