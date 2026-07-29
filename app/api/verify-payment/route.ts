import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get("reference");

  if (!reference) {
    return NextResponse.json({ error: "Missing reference." }, { status: 400 });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json({ error: "Payments are not configured yet." }, { status: 500 });
  }

  try {
    const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: { Authorization: `Bearer ${secretKey}` }
    });
    const data = await res.json();

    if (!res.ok || !data.status) {
      return NextResponse.json({ error: "Could not verify payment." }, { status: 502 });
    }

    return NextResponse.json({
      success: data.data.status === "success",
      amount: data.data.amount / 100,
      reference: data.data.reference,
      metadata: data.data.metadata
    });
  } catch (err) {
    console.error("Verify route error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
