"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const steps = [
  { n: "01", title: "Share your inspiration", body: "Upload reference images or describe the look you're after." },
  { n: "02", title: "Choose your details", body: "Select fabric, embroidery, and stoning preferences." },
  { n: "03", title: "We craft it", body: "Our tailors bring your piece to life with precision and care." }
];

type Status = "idle" | "sending" | "sent" | "error";

export default function CustomOrder() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/custom-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="order" className="py-28">
      <div className="max-w-site mx-auto px-8">
        <Reveal>
          <div className="bg-ink text-paper rounded-lg p-9 md:p-16 grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-14">
            <div>
              <div className="eyebrow">Bespoke Service</div>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] my-4">Start your custom order</h2>
              <p className="text-white/70 max-w-md">
                Tell us your vision and we&apos;ll bring it to life — from fabric selection to the final
                stitch.
              </p>
              <div className="mt-8 flex flex-col gap-5">
                {steps.map((s) => (
                  <div key={s.n} className="flex gap-4 items-start">
                    <span className="font-serif italic text-gold text-xl w-7">{s.n}</span>
                    <div>
                      <h5 className="text-[0.98rem] mb-1 font-medium">{s.title}</h5>
                      <p className="text-white/65 text-[0.88rem]">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
              <Field name="fullName" label="Full name" placeholder="Your name" required />
              <Field name="phone" label="Phone / WhatsApp" placeholder="+234…" type="tel" required />
              <Field
                name="measurements"
                label="Measurements"
                placeholder="e.g. Bust, waist, hip, length"
                className="sm:col-span-2"
              />

              <SelectField
                name="fabric"
                label="Fabric preference"
                options={["Choose a fabric", "Ankara", "Lace", "Silk", "Aso-Oke", "Linen", "Bring my own fabric"]}
              />
              <SelectField
                name="embroidery"
                label="Embroidery"
                options={["None", "Minimal accent", "Full panel", "Custom logo/motif"]}
              />
              <SelectField name="stoning" label="Stoning" options={["None", "Light", "Medium", "Heavy / statement"]} />

              <div className="sm:col-span-2">
                <label className="block text-[0.72rem] uppercase tracking-wide text-gold-soft mb-2">
                  Additional notes
                </label>
                <textarea
                  name="notes"
                  placeholder="Describe your event, timeline, and any special requests"
                  className="w-full bg-white/5 border border-white/20 rounded px-4 py-3 outline-none focus:border-gold min-h-[90px]"
                />
              </div>

              <div className="sm:col-span-2 border border-dashed border-white/25 rounded-md p-7 text-center text-white/60 text-[0.85rem]">
                📎 <b className="text-gold-soft">Click to upload</b> design inspiration or reference photos
                <div className="text-white/35 text-[0.72rem] mt-1.5">
                  (upload not yet connected — see README)
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="sm:col-span-2 bg-gold text-ink py-3.5 rounded-full uppercase text-[0.85rem] font-semibold tracking-wide hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {status === "sending" ? "Submitting…" : "Submit Custom Request"}
              </button>
              {status === "sent" && (
                <p className="sm:col-span-2 text-gold-soft text-[0.85rem]">
                  Thank you — your custom order request has been sent. We'll reach out shortly.
                </p>
              )}
              {status === "error" && (
                <p className="sm:col-span-2 text-red-400 text-[0.85rem]">
                  Something went wrong submitting your request. Please try again, or reach us on WhatsApp.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-[0.72rem] uppercase tracking-wide text-gold-soft mb-2">{label}</label>
      <input
        {...props}
        className="w-full bg-white/5 border border-white/20 rounded px-4 py-3 outline-none focus:border-gold"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-[0.72rem] uppercase tracking-wide text-gold-soft mb-2">{label}</label>
      <select
        name={name}
        className="w-full bg-white/5 border border-white/20 rounded px-4 py-3 outline-none focus:border-gold"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
