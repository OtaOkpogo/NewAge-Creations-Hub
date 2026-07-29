"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const infoItems = [
  {
    icon: "📍",
    title: "Studio Address",
    body: "61 Afaha Uqua Road, Eket, Akwa Ibom, Nigeria",
  },
  { icon: "📞", title: "Phone", body: "+234 7072184195" },
  { icon: "✉️", title: "Email", body: "hello@newagecreationshub.com" },
  { icon: "🕒", title: "Business Hours", body: "Mon – Fri, 9:00 AM – 5:30 PM" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-28 bg-paper-dim">
      <div className="max-w-site mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-14">
        <Reveal>
          <div className="eyebrow">Get In Touch</div>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] my-4">
            We&apos;d love to hear from you
          </h2>
          <p className="text-[1.08rem] text-ink-soft mb-4">
            Visit the studio, send a message, or reach us directly on WhatsApp
            for a quick response.
          </p>

          {infoItems.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 py-5 border-b border-line"
            >
              <div className="w-[38px] h-[38px] rounded-full bg-emerald-soft text-emerald flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h5 className="text-[0.95rem] font-medium mb-1">
                  {item.title}
                </h5>
                <p className="text-[0.87rem] text-ink-soft">{item.body}</p>
              </div>
            </div>
          ))}

          <div className="mt-6 aspect-video rounded-md overflow-hidden border border-line">
            <iframe
              title="Studio location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=3.32%2C6.58%2C3.38%2C6.63&layer=mapnik"
              loading="lazy"
              className="w-full h-full border-0 grayscale-[0.3]"
            />
          </div>

          <div className="flex gap-3 mt-6">
            {["IG", "FB", "TT", "WA"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="w-[38px] h-[38px] rounded-full border border-line flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[0.72rem] uppercase tracking-wide text-ink-soft mb-2">
                Name
              </label>
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full bg-paper border border-line rounded px-4 py-3 outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[0.72rem] uppercase tracking-wide text-ink-soft mb-2">
                Email
              </label>
              <input
                name="email"
                required
                type="email"
                placeholder="you@email.com"
                className="w-full bg-paper border border-line rounded px-4 py-3 outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[0.72rem] uppercase tracking-wide text-ink-soft mb-2">
                Subject
              </label>
              <input
                name="subject"
                placeholder="How can we help?"
                className="w-full bg-paper border border-line rounded px-4 py-3 outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-[0.72rem] uppercase tracking-wide text-ink-soft mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                placeholder="Tell us a little about your request"
                className="w-full bg-paper border border-line rounded px-4 py-3 outline-none focus:border-gold min-h-[110px]"
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-ink text-paper py-3.5 rounded-full uppercase text-[0.85rem] font-semibold tracking-wide hover:bg-gold hover:text-ink transition-colors disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
            {status === "sent" && (
              <p className="text-emerald text-[0.85rem]">
                Thanks — your message has been sent. We'll be in touch soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-600 text-[0.85rem]">
                Something went wrong sending your message. Please try again, or
                reach us directly on WhatsApp.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
