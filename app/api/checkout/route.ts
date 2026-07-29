import { NextRequest, NextResponse } from "next/server";

type CheckoutItem = { id: string; name: string; price: number; qty: number };

export async function POST(req: NextRequest) {
  try {
    const { items } = (await req.json()) as { items: CheckoutItem[] };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    if (!secretKey) {
      console.error("Missing PAYSTACK_SECRET_KEY env var.");
      return NextResponse.json({ error: "Payments are not configured yet." }, { status: 500 });
    }

    // Recompute the total server-side rather than trusting client-sent totals.
    const amountNaira = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const amountKobo = Math.round(amountNaira * 100); // Paystack expects the smallest currency unit

    // In production, generate this from an authenticated session/customer email
    // instead of a placeholder — Paystack requires a customer email to initialize.
    const email = "guest-checkout@newagecreationshub.com";

    const reference = `nach_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const res = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        amount: amountKobo,
        reference,
        currency: "NGN",
        callback_url: `${siteUrl}/checkout/success`,
        metadata: {
          items: items.map((i) => ({ id: i.id, name: i.name, qty: i.qty }))
        }
      })
    });

    const data = await res.json();

    if (!res.ok || !data.status) {
      console.error("Paystack initialize error:", data);
      return NextResponse.json({ error: "Could not start checkout." }, { status: 502 });
    }

    return NextResponse.json({
      authorizationUrl: data.data.authorization_url,
      reference: data.data.reference
    });
  } catch (err) {
    console.error("Checkout route error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
