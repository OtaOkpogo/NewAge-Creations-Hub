import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    const {
      fullName,
      phone,
      measurements,
      fabric,
      embroidery,
      stoning,
      notes
    } = await req.json();

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Full name and phone number are required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !toEmail) {
      console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL env vars.");
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "NewAge Creations Hub <onboarding@resend.dev>",
      to: toEmail,
      subject: `[Custom Order] ${fullName}`,
      text: [
        `Name: ${fullName}`,
        `Phone / WhatsApp: ${phone}`,
        `Measurements: ${measurements || "—"}`,
        `Fabric preference: ${fabric || "—"}`,
        `Embroidery: ${embroidery || "—"}`,
        `Stoning: ${stoning || "—"}`,
        "",
        "Notes:",
        notes || "—",
        "",
        "Note: reference image upload is not yet wired to storage — see README."
      ].join("\n")
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send request." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Custom order route error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
