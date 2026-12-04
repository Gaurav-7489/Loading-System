# UAE website improvements: handover

This document covers what changed in this repository, how it was verified, and the changes that only the CMS (Drupal) and CRM (Pardot) owners can make. Results in `docs/results/` and comparison images in `docs/screenshots/` come from real runs; nothing here is estimated.

## 1. What this repository is, and what it is not

| | Live site (`www.loading-systems.com/en-ae`) | This repository |
|---|---|---|
| Stack | Drupal 8/9, `bootstrap_custom` theme, Bootstrap 3 from jsdelivr | Next.js 16 static export (App Router), React 19, Tailwind 4 |
| Analytics / consent | GTM-5BP32B8, Cookiebot, HubSpot 3828212, adcalls, AddThis | Own consent banner (necessary / analytics / marketing). No tags are loaded until the GTM container is added (§5) |
| Forms / CRM | Pardot iframes on `go.loading-systems.com` (account 709633) | On-site forms that post JSON to a CRM-owned endpoint (`NEXT_PUBLIC_FORM_ENDPOINT`), mapped to the same Pardot field IDs |
| Other countries | Same Drupal instance | Not touched. The region selector links out to the live regional sites |

**No Drupal source, theme or admin access was available.** Every issue below was rechecked on the live site, but it can only be fixed there by the Drupal owner (§4). Everything in §2 was implemented and verified in this repository.

## 2. Reported issues: recheck and outcome

| Reported issue | Live site (rechecked) | This build |
|---|---|---|
| Products overview has no catalogue grid | **Confirmed.** `/en-ae/products` server HTML has no product grid | Server-rendered grid of all 8 ranges in the live taxonomy order, visible without JS. Industry and keyword filter, live count, reset, empty and error states, URL state with working Back |
| White header lettering on white | **Confirmed.** The only logo file, `ls_logo_0.png`, has white lettering | Dark-lettering logo variant (`public/images/brand/ls-logo-dark.png`) on the white header; the original is kept for dark surfaces |
| Contact content overlaps header | **Confirmed** on scroll (`docs/screenshots/live-contact-scrolled.jpg`) | Sticky 72px header in normal flow; anchors use `scroll-padding-top`, so nothing sits under it |
| Green and red buttons mixed | **Confirmed** ("Free consultation" / "Contact us" green next to red) | Red for primary actions, charcoal or outline for secondary. Green is a status colour only |
| Four oversized portrait panels | **Confirmed** (homepage panels → `/en-ae/node/1,2,3,212`) | Compact category, industry and story cards with real imagery |
| 2021/2022 articles shown as "latest" | **Confirmed** (29/10/2021, 13/04/2022) | Shown as "Insights" with visible publication dates; no "latest" wording |
| Three unlabelled "Any" filters | **Confirmed** (`field_market_ref_target_id_selective`, `title_selective`, `field_product_ref_target_id_selective`) | Visible labels Industry / Customer / Product, reset, count, empty state, Back support |
| Quote form problems | **Confirmed** on Pardot form `pw75b`: country unselected, "Zip (project location)", email opt-in **required**, separate tall page | UAE preselected but changeable; emirate select for the UAE, city/region field otherwise; optional opt-in, unticked, kept separate from the privacy notice; product context carried through; real pending / error / retry / success states |

Other live defects found during inspection:
- `/en-ae` canonical points to `/en`.
- The hero button links to `/node/48` without the `/en-ae` prefix.
- An empty `tel:` link.
- `pardot.js` returns 404.
- Eight duplicate drupal-bootstrap CSS files are loaded from jsdelivr.

## 3. Changes in this repository

Work followed the brief's order: catalogue and header fixes, then shared design and navigation, then homepage and product templates, then enquiries, then the remaining pages.

**Shared design**
- Tokens: white and neutral surfaces, charcoal `#1d1d1b`, brand red `#e00034` (sampled from the live site) with `#b4002a` for red text on light, and green `#17803f` for status only.
- Visible focus outlines.
- Content is visible by default. The subtle reveal runs only after hydration and never on content already on screen, and a 2.5 s failsafe turns it off.
- Removed: Lenis smooth scroll, the full-screen preloader (it covered every page indefinitely without JS), the page-transition curtain, the scroll-progress bar and split-text animation.

**Navigation**
- Products / Industries & Solutions / Service & Maintenance / Architects & BIM / Resources / Contact.
- Utility bar: UAE phone, hours, customer portal (`my.loading-systems.com`) and region selector (links to the live regional sites).
- Search (Ctrl/⌘ K), Request a quote, and a mobile quick-action bar (Call / Service / Quote).
- The Products mega menu opens by click, keyboard or hover-intent, closes on Escape or an outside click, and returns focus to its button. The mobile menu works by tap only, with products in an accordion.

**Homepage** (sections A–H): hero, customer proof, category grid, industries, service band with its own action, customer stories (UAE project vs international references labelled), architect resources, Insights with dates, FAQ, contact and footer. Vehicle-restraint safety sits inside the product story as a callout.

**Product detail** (8 ranges, live slugs): breadcrumbs, gallery, in-page navigation, overview, types (linked to the live detail pages), and a specifications table of published values only. Also applications with related stories, downloads (BIM, brochure, technical advice), a sticky product-specific quote action that preselects the product, related products and ProductGroup JSON-LD.

**Contact** (`/contact-us/`):
- UAE office details and direct actions (call, email, directions, hours) at the top.
- Three journeys: equipment quotation, service or repair, and architect or technical advice. The choice is kept in `?enquiry=`, with `?product=` for product context. The map loads only on request.
- Forms:
  - Persistent labels with required/optional marked; an error summary that takes focus and links to each field; `aria-invalid` and `aria-describedby` on fields.
  - Values are kept after a failure; a guard prevents duplicate submissions; there is a honeypot.
  - Attribution is captured: UTM, gclid, landing page and referrer.

**Industries & Solutions**: nine industries (live slugs) and six customer stories. IKEA Dubai South is labelled as the UAE project; DHL, bol.com, Alcon, Tigar Tyres and ICI Paris XL are labelled as international. Filters, count, reset, empty state and Back all work.

**Service & Maintenance**, **Architects & BIM** (BIMobject embed loaded on demand, plus a direct link as fallback), and **Resources** (table with Type / Product / Format / Access columns, plus dated Insights) are included. **About**, the legal pages and the 404 page were updated to the new design and routes.

**SEO**
- Absolute canonicals on every page (the earlier root canonical would have pointed every page to home).
- Sitemap and robots use the same origin; JSON-LD has the verified Dubai South address.
- `NEXT_PUBLIC_BASE_PATH=/en-ae` serves the build under the regional prefix, and `public/_redirects` maps the live Drupal paths (including `node/1,2,3,212,48`) and the old preview paths to the new routes.
- hreflang alternates for other regions are owned by the Drupal site and are not emitted here. The region selector does not change them.

**Performance**
- Responsive WebP derivatives with `srcset` and `sizes`, and reserved aspect ratios.
- Lazy loading below the fold; the hero image loads with priority.
- Maps and the BIM embed are deferred.
- Fonts are self-hosted Latin subsets, preloaded through `next/font/local`.
- Dependency removed: `lenis`.

**Content safety**
- Unverified facts are hidden, not guessed. The WhatsApp number from the earlier build is not on the live site, so it is set to `null` until confirmed.
- Product facts list published values only. UAE availability per range is "confirm".

## 4. Changes only the Drupal owner can make (live site)

1. **Products overview:** enable or restore the catalogue view block on `/en-ae/products` so the 8 ranges render server-side.
2. **Header logo:** upload a dark-lettering logo variant for the white header (or provide the official SVG).
3. **Canonical:** `/en-ae` should be self-canonical (it currently points to `/en`). Keep the hreflang set.
4. **Links:**
   - Hero button `/node/48` should become `/en-ae/…` (region prefix missing).
   - Homepage panels should use path aliases, not `/en-ae/node/N`.
   - Remove the empty `tel:` link.
5. **Contact page:** the content area must start below the fixed header (overlap on scroll).
6. **Buttons:** replace green CTA styles with the red primary or outline secondary style.
7. **Market filters:** add visible labels (Industry / Customer / Product) to the three exposed filters, plus a reset link and a result count.
8. **News:** label older items as Insights and show dates; don't call them "latest".
9. **Assets:**
   - Remove the 7 duplicate drupal-bootstrap CSS includes.
   - Fix or remove the `pardot.js` reference (404).

## 5. CRM / Pardot handover (owner: marketing ops)

The Pardot form `pw75b` has reCAPTCHA, so a website cannot post to it directly. The on-site forms therefore send JSON to an endpoint you own, which forwards to a **Pardot Form Handler**.

**Endpoint contract:**
- `POST ${NEXT_PUBLIC_FORM_ENDPOINT}` with `Content-Type: application/json`.
- The body is `EnquiryPayload` (`src/lib/crm.ts`) plus a `pardot` object already keyed by field ID.
- Respond `200 {"ok":true,"reference":"…"}`. Use 4xx for rejected input (shown as "check your details") and 5xx for server errors (shown with Retry).
- Allow CORS from the site origin.
- Verify a bot check server-side (for example Cloudflare Turnstile) and route by `kind`: `quote` → sales, `service` → service, `advice` → technical.

**Field mapping (quote form `pw75b`, unchanged IDs):**

| Field | Pardot ID |
|---|---|
| First name | `709633_172311pi_709633_172311` |
| Last name | `709633_172314pi_709633_172314` |
| Email (required) | `709633_172317pi_709633_172317` |
| Company | `709633_172320pi_709633_172320` |
| Project location (was "Zip") | `709633_172323pi_709633_172323` |
| Phone | `709633_172326pi_709633_172326` |
| Comments (required) | `709633_172329pi_709633_172329` |
| Country (UAE = `2039497`) | `709633_184039pi_709633_184039` |
| Email opt-in (only sent when ticked) | `709633_172332pi_709633_172332_1744497` = `1744497` |

Other forms referenced: `p57rg` (homepage consultation), `td3ly` (contact), `qm5jt` (brochure), `hdl82` (architect advice), `g7gy7` (whitepaper).

**Changes needed in Pardot:**
1. Make the email opt-in **optional** (it is currently required, so consent is not freely given).
2. Default the country to United Arab Emirates on the UAE forms.
3. Rename "Zip (project location)" to "Emirate / city of the project".
4. Create the Form Handler(s) with the mapping above, and add completion actions for routing.
5. Add custom fields if you want them in Pardot: `product`, `enquiry_kind`, `utm_*`, `gclid`, `landing_page`.

**Until the endpoint exists:** the forms open the visitor's email app with the enquiry prefilled. The success screen says the request is only sent when they press send, and links to the live Pardot form and the phone number. This is tested (§6).

**Analytics:** add GTM-5BP32B8 behind the analytics consent category. Forms dispatch a `lsme:enquiry` window event (`{kind, route}`) on success for a GTM listener.

## 6. Verification (all on the static production build)

| Check | Result | Evidence |
|---|---|---|
| TypeScript (`tsc --noEmit`) and `next build` | Pass, 38 static pages | build output |
| Functional (Playwright): navigation by keyboard, click and touch; region links; catalogue and stories filters with Back; three enquiry journeys; validation; failure → retry → success against a **local mock endpoint**; duplicate-click guard; Pardot field mapping; product preselection; mailto fallback; tel/mailto links; crawl of 34 internal pages; no-JS rendering | **75 / 75 pass** | `docs/results/functional.txt` |
| axe-core, WCAG 2.0/2.1/2.2 A+AA rules, 13 pages × 1440 / 768 / 390 | **0 violations** (before build: 14 rule violations on 7 pages, including colour contrast and label/name mismatch) | `docs/results/axe-*.txt` |
| Horizontal overflow, 13 pages × 360 / 390 / 640 (1280 at 200% zoom) / 768 / 1280 / 1440 | **78 / 78 none** | `docs/results/overflow.txt` |
| Performance, before vs after, same machine and server (table below) | Real-throttled LCP 8.8–9.9 s → 1.7 s | `docs/results/performance.txt` |

No submission was sent to the live Pardot account. Form delivery was validated only against the local mock endpoint (`tests/mock-endpoint.js`), which is the approved test route.

**Performance** (Lighthouse 12, mobile, median of 3; before = previous build of this repo):

| Page | Throttling | Score | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| Home | applied (DevTools) | 47 → **85** | 1.50 → 1.62 s | 9.90 → **1.71 s** | 763 → 466 ms | 0.002 → 0.026 |
| Products | applied | 57 → **90** | 1.46 → 1.58 s | 8.82 → **1.70 s** | 418 → 304 ms | 0.002 → 0 |
| Contact | applied | 46 → **90** | 1.48 → 1.63 s | 8.77 → **1.67 s** | 369 → 311 ms | 0.238 → **0** |
| Home | simulated (Lantern) | 70 → 76 | 1.66 → **0.90 s** | 7.41 → 6.76 s | 134 → 53 ms | 0.002 → 0 |

The simulated LCP stays high in both builds because Lantern attributes all JavaScript fetched before the observed text LCP to it. The applied-throttling runs measure the real paint. Both are reported. The live Drupal site was not benchmarked against these numbers: its third-party tags (GTM, Cookiebot, HubSpot and others) are blocked in the test environment, so conditions would not be identical.

**Re-run** (Chromium + Playwright installed globally; axe-core via `npm i --no-save axe-core`):

```bash
npm run build && node tests/serve.js out 4002
NEXT_PUBLIC_FORM_ENDPOINT=http://localhost:4010/enquiry npm run build   # test build, served on 4012
node tests/mock-endpoint.js
NODE_PATH=$(npm root -g) node tests/functional.js http://localhost:4012 http://localhost:4002
```

## 7. Remaining dependencies

- Drupal source or admin access to apply §4 on the live site, or a decision to replace the UAE section with this build (`NEXT_PUBLIC_BASE_PATH=/en-ae` plus `public/_redirects`).
- Pardot Form Handler and endpoint (§5); GTM container behind consent.
- Official SVG logo (light and dark); high-resolution and UAE project photography; staff photos.
- UAE availability per product range; confirmation of office hours, WhatsApp and separate service/sales inboxes.
- IKEA permission to name the project; direct PDF/CAD file URLs (brochures are currently gated by Pardot); a direct BIMobject brand URL.
- Arabic content, if required for the UAE.
- Canonical domain decision (`loading-systems.ae` vs `loading-systems.com/en-ae`, set with `NEXT_PUBLIC_SITE_URL`).
