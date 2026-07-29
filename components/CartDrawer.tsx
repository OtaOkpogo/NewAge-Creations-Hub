"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";

function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export default function CartDrawer() {
  const { items, isOpen, close, setQty, removeItem, subtotal } = useCart();
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "loading" | "error">("idle");

  const handleCheckout = async () => {
    setCheckoutStatus("loading");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty }))
        })
      });
      const data = await res.json();
      if (!res.ok || !data.authorizationUrl) throw new Error(data.error || "Checkout failed");
      window.location.href = data.authorizationUrl;
    } catch {
      setCheckoutStatus("error");
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-[700] transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={close}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-paper z-[701] shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <h3 className="font-serif text-xl">Your Bag {items.length > 0 && `(${items.length})`}</h3>
          <button aria-label="Close cart" onClick={close} className="text-xl">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <p className="text-ink-soft text-sm mt-10 text-center">Your bag is empty.</p>
          ) : (
            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-20 h-24 rounded overflow-hidden flex-shrink-0">
                    <Image src={item.img} alt={item.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[0.92rem] font-medium mb-1">{item.name}</h4>
                    <p className="text-gold font-serif mb-2">{formatNaira(item.price)}</p>
                    <div className="flex items-center gap-3">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => setQty(item.id, item.qty - 1)}
                        className="w-7 h-7 rounded-full border border-line flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="text-sm w-4 text-center">{item.qty}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => setQty(item.id, item.qty + 1)}
                        className="w-7 h-7 rounded-full border border-line flex items-center justify-center"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto text-[0.78rem] text-ink-soft underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-line">
            <div className="flex justify-between mb-4">
              <span className="text-ink-soft text-sm">Subtotal</span>
              <span className="font-serif text-lg text-gold">{formatNaira(subtotal)}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={checkoutStatus === "loading"}
              className="w-full bg-ink text-paper py-3.5 rounded-full uppercase text-[0.85rem] font-semibold tracking-wide hover:bg-gold hover:text-ink transition-colors disabled:opacity-60"
            >
              {checkoutStatus === "loading" ? "Redirecting to payment…" : "Checkout"}
            </button>
            {checkoutStatus === "error" && (
              <p className="text-red-600 text-[0.8rem] mt-3">
                Couldn&apos;t start checkout. Please try again.
              </p>
            )}
            <p className="text-[0.72rem] text-ink-soft mt-3 text-center">
              Secure payment via Paystack. Shipping calculated at checkout.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
