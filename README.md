# Loading Systems Middle East — website

The UAE website for Loading Systems Middle East, built from the VandLabs *Strategic Brief* and *Website Requirements Checklist* (24 Oct 2026).

**Stack:** Next.js 16 (App Router, static export) · React 19 · Tailwind CSS 4 · Motion (Framer Motion) · Lenis smooth scroll · lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out — deploy to any static host / CDN
```

Optional: set `NEXT_PUBLIC_FORM_ENDPOINT` to a form backend (Formspree, a serverless function, CRM webhook…). Without it, forms open the visitor's email app pre-filled and addressed to the sales or service inbox, so no enquiry is lost.

## Structure (checklist C1 — seven doors)

| Section | Route | Notes |
|---|---|---|
| Home | `/` | Leads with products → UAE proof → service (decision D4 proposal) |
| Products | `/products/`, `/products/[slug]/` | All 8 ranges (C3) on one template (D1): summary, key specs, standards, variants, downloads, quote button. Interactive "build your bay" configurator. |
| Markets | `/markets/`, `/markets/[slug]/` | 6 candidate sectors; `proof: "uae" \| "candidate"` flag per sector (C4) |
| Projects | `/projects/`, `/projects/[slug]/` | Filterable by country/market (C5). IKEA Dubai South (134 dock openings) |
| Service | `/service/` | Service request form, breakdown line + real hours (F1/F2), plans, app, spare parts |
| Resources | `/resources/` | Filterable files list, BIM library |
| About | `/about/` | Group → Dubai → UAE project, timeline, UAE news, legal details (D4) |
| Contact | `/contact/` | Separate Sales and Service forms (E3), hours, address, consent-gated map |
| Legal | `/privacy/`, `/terms/`, `/cookies/` | Drafts for counsel review (G1–G3) |

On every page: phone in header, Service + Quote buttons (C2), mobile Call/Service/Quote bar, language switch (EN; Arabic pending D3), ⌘K search, cookie consent (G2), full footer (C6), helpful 404 (C7), breadcrumbs.

## Motion

- First-visit intro: "Loading…" counter, then the screen lifts away like a sectional door (once per session).
- Route transitions: dark slats roll up like a door onto the new page.
- Hero: live illustration of three bays — signal lights go green, doors roll up, leveller lips deploy, pallets come out.
- Magnetic buttons with fill sweep and arrow hand-off, rolling-letter nav links, sliding nav highlight, mega menu.
- Word-by-word headline reveals, counters, marquee, spotlight cards, pinned horizontal "life of a bay" timeline, drawing-in dock plan (134 docks), scroll-drawn timeline, animated form states.
- Every product drawing animates on hover (levellers lip, doors lift, platforms rise, lights turn green).
- All motion respects `prefers-reduced-motion`.

## Where to edit content

- `src/lib/site.ts` — phone, WhatsApp, emails, address, hours, legal entity, group links.
- `src/lib/products.ts` — product ranges.
- `src/lib/content.ts` — markets, projects, resources, journey, FAQ.

See **[CONTENT-TODO.md](CONTENT-TODO.md)** for every item that must be confirmed before launch.
