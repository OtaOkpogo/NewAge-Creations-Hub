# NewAge Creations Hub — Next.js site

A Next.js 14 (App Router) + TypeScript + Tailwind CSS build of the NewAge
Creations Hub homepage, following the black / gold / ivory / emerald brand
direction, with a stitched-line divider as the recurring signature motif.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY and CONTACT_TO_EMAIL
npm run dev
```

Then open http://localhost:3000.

### Email setup (Contact + Custom Order forms)

Both forms now submit to real API routes (`app/api/contact` and
`app/api/custom-order`) that send email via [Resend](https://resend.com):

1. Create a free Resend account and API key.
2. For quick local testing you can send from `onboarding@resend.dev` (already
   set as the `from` address in both routes) — real production use requires
   verifying your own sending domain in Resend and updating the `from`
   address in `app/api/contact/route.ts` and `app/api/custom-order/route.ts`.
3. Put the API key and the inbox you want submissions sent to into
   `.env.local` (see `.env.example`).
4. Restart `npm run dev` after adding env vars.

Both forms show inline loading/success/error states — no more `alert()`.

### Payment setup (Shop cart + checkout)

The shop now has a working cart (add/remove/adjust quantity, persisted in
`localStorage`, opened from the bag icon in the header) and checkout is
wired to [Paystack](https://paystack.com), the standard gateway for Nigeria:

1. Create a free Paystack account and grab your **test** secret key from
   Settings → API Keys & Webhooks.
2. Add `PAYSTACK_SECRET_KEY` to `.env.local`. Leave `NEXT_PUBLIC_SITE_URL`
   as `http://localhost:3000` for local dev.
3. Clicking "Checkout" calls `app/api/checkout/route.ts`, which
   recalculates the total server-side (never trusts the client's number)
   and initializes a Paystack transaction, then redirects to Paystack's
   hosted payment page.
4. After payment, Paystack redirects to `/checkout/success`, which calls
   `app/api/verify-payment/route.ts` to confirm the transaction actually
   succeeded before clearing the cart and showing a confirmation.
5. Use Paystack's [test card numbers](https://paystack.com/docs/payments/test-payments/)
   to try the full flow without real money.

Still needed before this is production-ready:
- A real customer email at checkout (currently a placeholder — add an email
  field to the cart drawer, or require login, before initializing payment)
- Order persistence (currently a successful payment just shows a
  confirmation; nothing is saved to a database or emailed to you yet — the
  `metadata.items` returned from `/api/verify-payment` has what you need to
  build that)
- Switch to live Paystack keys and your real domain for `NEXT_PUBLIC_SITE_URL`
  when you're ready to launch
- A Paystack webhook (`/api/webhooks/paystack`) as a more reliable
  alternative/backup to the redirect-based verification above

This was generated without internet access in the build environment, so
`npm install` has not been run or verified here — run it locally and let me
know if anything doesn't resolve cleanly (Next 14 / React 18 / Tailwind 3
are current stable versions as of writing, but pin exact versions if you hit
issues).

## What's implemented

- Full responsive homepage: Hero, About, Services, Gallery (with category
  filters + lightbox), Shop catalog UI, Custom Order form, Testimonials
  carousel, Blog preview, FAQ accordion, Contact + map + newsletter, Footer
- Sticky header with mobile menu and dark mode toggle (class-based, via
  Tailwind `dark:`-ready CSS variables in `globals.css`)
- WhatsApp floating button, scroll-to-top button, cookie consent banner
- Scroll-reveal animations via `IntersectionObserver` (`components/Reveal.tsx`)
- All content centralized in `lib/data.ts` — edit copy, services, gallery
  images, products, testimonials, blog posts, and FAQs from one place
- Images currently point to picsum.photos placeholders — swap in real
  photography by replacing URLs in `lib/data.ts` and `Hero.tsx`/`About.tsx`

## What still needs real backend work

This covers the front-end of your original brief. The following need
server-side / third-party integration and are stubbed with UI only:

1. ~~Custom Order form + Contact form~~ — **done.** Both submit to real API
   routes and email you via Resend (see setup above).
2. ~~Shop cart + checkout~~ — **mostly done.** Cart state, drawer, and
   Paystack checkout are wired up (see setup above). Remaining: capture a
   real customer email, persist orders, and add a webhook for reliability.
3. **File upload** in the Custom Order form — the drop zone is UI-only;
   needs actual upload handling (e.g. to S3, Cloudinary, or UploadThing),
   plus attaching the file/link in the order email.
4. **Blog** — currently static preview cards. If you want to publish posts
   without redeploying code, connect a headless CMS (Sanity, Contentful) or
   use local MDX files.
5. **Newsletter signup** — needs a provider (Mailchimp, Beehiiv, etc.).
6. **Live chat** — the WhatsApp button links to `wa.me`; swap in a chat
   widget (Tawk.to, Crisp) if you want in-page live chat instead.
7. **Appointment booking** — not yet built; Calendly embed or a custom
   booking flow would go in a new `/book` route.
8. **SEO/accessibility polish** — metadata is set in `app/layout.tsx`;
   add per-page metadata, structured data (Organization/Product schema),
   and an `alt`-text pass once real images are in place.

## Project structure

```
app/
  layout.tsx       — fonts, metadata
  globals.css       — brand colors (CSS variables), light/dark themes
  page.tsx          — assembles all sections
components/          — one component per section
lib/data.ts          — all copy and content data
tailwind.config.ts   — brand palette + marquee/fade animations
```

## Suggested next steps

Tell me which piece to build next — e.g. "wire up the contact form with an
API route and Resend" or "add real cart state to the shop" — and I'll build
that one, since each of these needs its own service credentials and testing
that's better done incrementally.
