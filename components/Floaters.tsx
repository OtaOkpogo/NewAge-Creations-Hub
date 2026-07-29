"use client";

import { useEffect, useState } from "react";

export default function Floaters() {
  const [showTop, setShowTop] = useState(false);
  const [showCookie, setShowCookie] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);

    const dismissed = localStorage.getItem("nach_cookie");
    if (!dismissed) {
      const t = setTimeout(() => setShowCookie(true), 1200);
      return () => {
        clearTimeout(t);
        window.removeEventListener("scroll", onScroll);
      };
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismissCookie = (value: string) => {
    localStorage.setItem("nach_cookie", value);
    setShowCookie(false);
  };

  return (
    <>
      <a
        href="https://wa.me/2348030000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-7 left-7 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg z-[400] text-xl"
      >
        💬
      </a>

      <button
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-7 right-7 w-[50px] h-[50px] rounded-full bg-ink text-paper flex items-center justify-center shadow-lg z-[400] transition-opacity ${
          showTop ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        ↑
      </button>

      <div
        className={`fixed bottom-0 left-0 right-0 bg-ink text-paper px-8 py-5 flex justify-between items-center gap-6 flex-wrap z-[600] transition-transform ${
          showCookie ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <p className="text-[0.85rem] max-w-[600px]">
          We use cookies to improve your browsing experience and personalize content. By continuing, you
          agree to our use of cookies.
        </p>
        <div className="flex gap-2.5 flex-shrink-0">
          <button
            onClick={() => dismissCookie("declined")}
            className="px-5 py-2.5 rounded-full border border-white/30 text-[0.85rem] font-semibold uppercase tracking-wide"
          >
            Decline
          </button>
          <button
            onClick={() => dismissCookie("accepted")}
            className="px-5 py-2.5 rounded-full bg-gold text-ink text-[0.85rem] font-semibold uppercase tracking-wide"
          >
            Accept
          </button>
        </div>
      </div>
    </>
  );
}
