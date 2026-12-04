# Loading Systems Middle East — UAE website

UAE section for Loading Systems (Dubai South office), rebuilt to fix the issues found on `www.loading-systems.com/en-ae`. **Read [docs/HANDOVER.md](docs/HANDOVER.md) first.** It covers what changed, how it was verified, the Drupal and Pardot changes only their owners can make, and the remaining dependencies.

**Stack:** Next.js 16 (App Router, static export) · React 19 · Tailwind CSS 4 · lucide icons. Fonts are self-hosted (`next/font/local`).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_FORM_ENDPOINT` | CRM proxy that forwards enquiries to a Pardot Form Handler (contract in HANDOVER §5). Without it, forms fall back to a prefilled email and say so honestly. |
| `NEXT_PUBLIC_BASE_PATH` | e.g. `/en-ae` to serve under the regional prefix. URLs, assets, canonicals and the sitemap follow it. |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (default `https://www.loading-systems.ae`; decision pending). |

`public/_redirects` maps the live Drupal paths and the earlier preview paths to the new routes (Netlify / Cloudflare Pages format).

## Routes (match the live `/en-ae` slugs)

| Section | Route |
|---|---|
| Home | `/` |
| Products | `/products/`, `/products/{industrial-doors, dock-levellers, dock-shelters, dock-houses, protection-systems, lifting-platforms, controls, accessories}/` |
| Industries & Solutions | `/markets-solutions/`, `/markets-solutions/[industry]/`, `/markets-solutions/[industry]/[story]/` |
| Service & Maintenance | `/services-systems/` |
| Architects & BIM | `/bim/` |
| Resources | `/resources/` (downloads and dated insights) |
| Contact | `/contact-us/?enquiry=quote|service|advice&product=…` |
| Other | `/about/`, `/privacy/`, `/terms/`, `/cookies/`, 404 |

## Principles

- Content is in the server HTML and visible without JavaScript; motion is a subtle reveal layered on after hydration, with a failsafe.
- Red is for primary actions; green is for status only.
- Only verified facts are published. Anything unconfirmed is hidden or marked `CONFIRM` in `src/lib/*` (see [CONTENT-TODO.md](CONTENT-TODO.md)).

## Where to edit content

- `src/lib/site.ts`: phone, emails, address, hours, navigation, regions, Pardot links.
- `src/lib/products.ts`: product ranges (published specs only).
- `src/lib/content.ts`: industries, customer stories, insights, resources, FAQ.
- `src/lib/media.ts`: image registry (WebP derivatives in `public/images`).
- `src/lib/crm.ts`: enquiry payload, Pardot field mapping and attribution.

## Tests

`tests/` holds the checks used for the handover: functional (Playwright, with a local mock CRM endpoint), axe accessibility, horizontal overflow, and a static server. Commands are in HANDOVER §6.
