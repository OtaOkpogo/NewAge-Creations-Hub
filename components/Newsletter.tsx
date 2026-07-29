"use client";

import Reveal from "./Reveal";

export default function Newsletter() {
  return (
    <div className="max-w-site mx-auto px-8">
      <Reveal>
        <div className="bg-emerald text-white rounded-lg p-8 md:p-14 flex justify-between items-center gap-10 flex-wrap">
          <div>
            <h3 className="text-white font-serif text-[1.7rem] max-w-[380px]">Join the NewAge circle</h3>
            <p className="text-white/75 mt-2.5 text-[0.92rem]">
              Seasonal drops, styling tips, and early access to new collections — straight to your inbox.
            </p>
          </div>
          <form
            className="flex min-w-[340px] flex-1"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              form.reset();
              alert("Subscribed — thank you!");
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 rounded-l-full outline-none text-ink"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-ink text-white rounded-r-full uppercase text-[0.8rem] font-semibold tracking-wide whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Reveal>
    </div>
  );
}
