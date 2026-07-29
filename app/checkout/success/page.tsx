"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

type Result = { status: "checking" | "success" | "failed"; amount?: number };

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference") || searchParams.get("trxref");
  const { clear } = useCart();
  const [result, setResult] = useState<Result>({ status: "checking" });

  useEffect(() => {
    if (!reference) {
      setResult({ status: "failed" });
      return;
    }
    fetch(`/api/verify-payment?reference=${reference}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          clear();
          setResult({ status: "success", amount: data.amount });
        } else {
          setResult({ status: "failed" });
        }
      })
      .catch(() => setResult({ status: "failed" }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference]);

  return (
    <div className="min-h-screen flex items-center justify-center px-8 text-center">
      <div className="max-w-md">
        {result.status === "checking" && (
          <>
            <h1 className="font-serif text-3xl mb-4">Confirming your payment…</h1>
            <p className="text-ink-soft">This will only take a moment.</p>
          </>
        )}
        {result.status === "success" && (
          <>
            <div className="w-16 h-16 rounded-full bg-emerald-soft text-emerald flex items-center justify-center mx-auto mb-6 text-2xl">
              ✓
            </div>
            <h1 className="font-serif text-3xl mb-4">Thank you for your order</h1>
            <p className="text-ink-soft mb-8">
              Your payment {result.amount ? `of ₦${result.amount.toLocaleString("en-NG")} ` : ""}was
              successful. We&apos;ll be in touch shortly to arrange delivery.
            </p>
            <Link
              href="/"
              className="inline-flex px-8 py-3.5 rounded-full bg-ink text-paper uppercase text-[0.85rem] font-semibold tracking-wide"
            >
              Back to Home
            </Link>
          </>
        )}
        {result.status === "failed" && (
          <>
            <h1 className="font-serif text-3xl mb-4">We couldn&apos;t confirm that payment</h1>
            <p className="text-ink-soft mb-8">
              If you were charged, please contact us on WhatsApp with your reference and we&apos;ll sort it
              out right away.
            </p>
            <Link
              href="/"
              className="inline-flex px-8 py-3.5 rounded-full bg-ink text-paper uppercase text-[0.85rem] font-semibold tracking-wide"
            >
              Back to Home
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-ink-soft">Loading…</p>
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
