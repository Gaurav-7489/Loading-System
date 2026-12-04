# Content to confirm before launch

Everything below is in the build as a working placeholder taken from public sources. Each must be confirmed by the named owner. Checklist IDs refer to the VandLabs Website Requirements Checklist.

## Decisions

| ID | Decision | Where in code |
|---|---|---|
| D1 / A2 | Canonical domain (`loading-systems.ae` assumed) | `SITE.url` in `src/lib/site.ts` |
| D3 / G4 | Arabic: none / key pages / full site. The region selector links to the live regional sites | `REGIONS` in `src/lib/site.ts` |
| D5 / F1 | After-hours route. None is published; set `SITE.afterHoursLine` once staffed. | `src/lib/site.ts` |
| D6 | Permission to name IKEA and show project details/photos | `STORIES` in `src/lib/content.ts` |
| E8 | WhatsApp: **hidden**. The earlier number (055 552 4237) is not on the live site. Set `SITE.whatsapp` once confirmed and monitored. | `src/lib/site.ts` |

## Company details (Dubai)

- [x] Primary phone **+971 4 887 97 66**: verified on the live UAE site and used site-wide
- [ ] Separate sales / service inboxes (E3). Both currently use `info@loading-systems.ae`, the only inbox published on the live site
- [x] Address verified from the live site: DLC-FC-5 / Office M-29, Dubai South – Dubai World Central, P.O. Box 644312. Map pin still to confirm
- [ ] Hours: Mon–Fri 09:00–17:00, Sat 09:00–13:00 (from Waze listing)
- [ ] Registered entity, trade licence, registered address (D4) — show "Pending confirmation by counsel"
- [ ] Official LinkedIn / YouTube URLs (M2)

## Group content

- [ ] Current, dated brochures, datasheets, drawings and certificates (B7, D2) — resources currently route to a request form
- [ ] Canonical BIM library URL (M1)
- [ ] Product specifications per range (D2, D3). Only values published on the live site are shown
- [ ] UAE availability per product range (marked "confirm")
- [ ] Service app store links and compatible panels (F4)
- [ ] Service plans offered in the UAE (F5)
- [ ] Official SVG logo (light and dark). The build uses the live PNG plus a dark-lettering variant made from it

## Projects and markets

- [ ] IKEA Dubai South: year (2015 shown), local scope, contracting entity, photos (D5)
- [ ] Further UAE/GCC references with permission (C5)
- [ ] Industries: the nine live sectors are kept; stories are labelled UAE project vs international reference
- [ ] UAE installation photography with alt text (D6). Group product imagery from the live CDN is used for now

## Technical (VandLabs)

- [ ] Form backend: set `NEXT_PUBLIC_FORM_ENDPOINT` to a proxy for a Pardot Form Handler (contract and field mapping in docs/HANDOVER.md §5)
- [ ] Analytics behind consent (L2) — read `getConsent()` / listen for `lsme:consent`
- [ ] Event tracking: enquiry, service request, phone tap, WhatsApp tap, download, BIM click (L3)
- [ ] Legal review of privacy notice, terms and cookie policy (G1–G3)
- [ ] Hosting/CDN near the Gulf, security headers, WAF (I4, K3)
- [x] Redirect map: `public/_redirects` (prefix with /en-ae if mounted there)
- [ ] Submit the sitemap (H2)
