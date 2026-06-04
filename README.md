# Marasi Estates — Dubai Real Estate Platform

A production-ready, full-stack real estate website for Dubai built with **Next.js 14 (App Router)**, **TypeScript** and **Tailwind CSS**. It covers **sale, rental and partnership** listings for homes, villas and apartments, with a server-validated lead form, SEO, and a data layer designed to be swapped for any headless CMS.

---

## ✨ Highlights

- **8 pages / 22 routes** — Home, Properties (filterable), Property detail (×9, statically generated), Buy, Rent, Partnership, About, Contact, plus `sitemap.xml`, `robots.txt` and a contact API.
- **Full-stack** — Edge API route (`/api/contact`) with **Zod** validation, a honeypot anti-spam field, and pluggable email delivery.
- **CMS-migratable by design** — every page reads content through one adapter (`lib/cms.ts`). Move to Sanity/Contentful/Strapi by implementing a single interface.
- **Secure** — strict CSP + HSTS + clickjacking/XSS headers (`next.config.mjs` + `middleware.ts`), no secrets in the client bundle, server-side validation.
- **Fast** — Server Components by default, `next/image` (AVIF/WebP), `next/font` (self-hosted, no layout shift), route-level code splitting. First Load JS ≈ 87–105 kB.
- **Accessible** — semantic HTML, visible focus rings, `prefers-reduced-motion` support, labelled controls.

---

## 🚀 Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

No environment variables are required to run locally — the site ships with bundled demo content and the contact form logs leads server-side.

```bash
npm run build   # production build
npm start       # serve the production build
```

> **Node 18.17+** is required (Next.js 14).

---

## ▲ Deploy to Vercel (a few steps)

1. Push this folder to a GitHub repo.
2. Go to **vercel.com → New Project → Import** your repo.
3. Vercel auto-detects Next.js — no build settings to change. Click **Deploy**.
4. (Optional) In **Project → Settings → Environment Variables**, add the values from `.env.example` (e.g. `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `LEADS_TO_EMAIL`).
5. Done. Your site is live with security headers and image optimisation already configured.

CLI alternative:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

---

## 🔁 Migrating to a CMS (the easy part)

Nothing in the app imports the data directly. Pages call **`lib/cms.ts`**, which exposes one interface:

```ts
interface CmsAdapter {
  getProperties(query?): Promise<Property[]>;
  getPropertyBySlug(slug): Promise<Property | null>;
  getFeatured(limit?): Promise<Property[]>;
  getAllSlugs(): Promise<string[]>;
  getTestimonials(): Promise<Testimonial[]>;
}
```

To switch data source:

1. Implement a new adapter object that satisfies `CmsAdapter` (fetch from your CMS, map the response to the `Property` / `Testimonial` types in `lib/types.ts`).
2. Add a `case` for it in `selectAdapter()` in `lib/cms.ts`.
3. Set `CMS_SOURCE=sanity` (or `contentful`, etc.) in your env.

The local content in `content/properties.ts` is the **only** file you remove. Pages, components, types and SEO stay untouched. Stub examples are already commented inside `lib/cms.ts`.

---

## 🔐 Security notes

- **Headers**: CSP, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` — applied site-wide via `next.config.mjs` and reinforced in `middleware.ts`.
- **Input**: all form submissions are validated server-side with Zod (length, type, email). A honeypot field silently drops bots.
- **Secrets**: email/CMS keys live in env vars and are only read inside server code — never shipped to the browser.
- If you add new remote image hosts or third-party scripts, extend the CSP `img-src` / `script-src` in `next.config.mjs`.

---

## ⚡ Performance notes

- Property pages are **statically generated** (`generateStaticParams`) → served as cacheable HTML.
- Images use `next/image` with AVIF/WebP, responsive `sizes`, and lazy-loading (first 3 cards/hero use `priority`).
- Fonts are self-hosted via `next/font` (Fraunces + Manrope) → zero render-blocking font requests, no CLS.
- Client JS is minimal — only the navbar, filters, gallery and form are client components.

---

## 📂 Structure

```
app/
  layout.tsx            Root layout, fonts, global SEO
  page.tsx              Home
  properties/           Listing + [slug] detail (SSG)
  buy/ rent/            Purpose-locked listings
  partnership/          Investment offerings + process
  about/ contact/       Company + lead form
  api/contact/route.ts  Edge API, Zod-validated
  sitemap.ts robots.ts  SEO
components/              UI (cards, grid, filters, gallery, form…)
lib/
  cms.ts                Adapter layer (the CMS seam)
  types.ts              Domain contract
  utils.ts              Formatting + site config
content/properties.ts   Local content (swap for CMS)
next.config.mjs         Security headers + image config
middleware.ts           Defence-in-depth headers
```

---

## 🛠 Customisation

- **Brand / colours**: `tailwind.config.ts` (`ink`, `sand`, `gold`) and `app/globals.css`.
- **Fonts**: swap the imports in `app/layout.tsx`.
- **Site details** (name, phone, address, URL): `lib/utils.ts` → `site`.
- **Listings**: edit `content/properties.ts` (typed — your editor will guide you).

---

© Marasi Estates — demo template. Replace placeholder contact details, RERA number and imagery before going live.
