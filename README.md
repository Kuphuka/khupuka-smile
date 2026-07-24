# Smile Wati iPhone

A premium, Apple-inspired storefront built with Next.js 14 (App Router), TypeScript, Tailwind
CSS, Three.js, GSAP ScrollTrigger, and Framer Motion.

## What's included

- **Hero** — a real Three.js scene (rotating 3D phone, physically lit) that responds to scroll
  via GSAP ScrollTrigger.
- **Shop** — live search, filter by model/storage/price, sort by newest/price, all client-side
  over a static product catalog in `lib/products.ts`.
- **Product pages** — dynamic routes (`app/product/[slug]`) with a colour-switching gallery,
  specs, warranty/delivery info, and related products.
- **Prices** — a full price table grouped by iPhone generation.
- **About, FAQ, Contact** — including a WhatsApp click-to-chat button on every page, an
  embedded Google Map, business hours, and a contact form.
- **SEO** — metadata per page, `sitemap.ts`, `robots.ts`.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Things to do before launch

1. **Product photography.** Every product "photo" right now is a custom SVG illustration
   (`components/PhoneMockup.tsx`), not a real photo — Apple's product photography is
   copyrighted, so it can't be used here. Swap in your own licensed photography or a
   photography package you're authorized to use. The gallery component
   (`components/ProductGallery.tsx`) and product cards (`components/ProductCard.tsx`) are the
   two places that render product imagery.
2. **WhatsApp number.** Already wired to +27 73 387 4514 in `lib/utils.ts`
   (`WHATSAPP_NUMBER`). Update there if it ever changes.
3. **Contact form backend.** `components/ContactForm.tsx` currently only simulates a submit.
   Wire it up to a real email/CRM provider (e.g. Resend, Formspree) or a Next.js Route Handler
   at `app/api/contact/route.ts`.
4. **Google Map.** `app/contact/page.tsx` embeds a generic Johannesburg map — replace the
   `src` on the iframe with your actual business location, or a Google My Business embed.
5. **Legal pages.** `app/privacy-policy` and `app/terms` are placeholders — have them reviewed
   against South Africa's POPIA before going live.
6. **Domain & metadata.** `app/layout.tsx` and `app/sitemap.ts` reference
   `https://smilewatiiphone.co.za` — update to your real domain once registered.
7. **Prices.** All prices live in `lib/products.ts` as plain numbers (ZAR). Update there when
   stock or pricing changes — the whole site (shop, prices table, product pages, WhatsApp
   order messages) reads from this single file.

## Deployment

This is a standard Next.js app — it deploys cleanly to Vercel (recommended), Netlify, or any
Node hosting that supports Next.js 14. No environment variables are required for the current
feature set.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom black/charcoal/grey token system, no gold, per brief)
- Three.js — hero 3D phone
- GSAP + ScrollTrigger — scroll-driven animation
- Framer Motion — micro-interactions, page/section transitions
