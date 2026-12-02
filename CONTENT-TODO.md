# Content to confirm before launch

Everything below is in the build as a working placeholder taken from public sources. Each must be confirmed by the named owner. Checklist IDs refer to the VandLabs Website Requirements Checklist.

## Decisions

| ID | Decision | Where in code |
|---|---|---|
| D1 / A2 | Canonical domain (`loading-systems.ae` assumed) | `SITE.url` in `src/lib/site.ts` |
| D3 / G4 | Arabic: none / key pages / full site. Switch is in the header, disabled. | `LanguageSwitch` in `Header.tsx` |
| D5 / F1 | After-hours route. None is published; set `SITE.afterHoursLine` once staffed. | `src/lib/site.ts` |
| D6 | Permission to name IKEA and show project details/photos | `PROJECTS` in `src/lib/content.ts` |
| E8 | WhatsApp: shown using 055 552 4237. Set `SITE.whatsapp = null` if not monitored. | `src/lib/site.ts` |

## Company details (Dubai)

- [ ] Primary phone: **+971 4 887 97 66** is used site-wide (B5/B6)
- [ ] Sales inbox `sales@loading-systems.ae` and service inbox `service@loading-systems.ae` (E3) — placeholders
- [ ] Exact street address and map pin in Dubai South (M2)
- [ ] Hours: Mon–Fri 09:00–17:00, Sat 09:00–13:00 (from Waze listing)
- [ ] Registered entity, trade licence, registered address (D4) — show "Pending confirmation by counsel"
- [ ] Official LinkedIn / YouTube URLs (M2)

## Group content

- [ ] Current, dated brochures, datasheets, drawings and certificates (B7, D2) — resources currently route to a request form
- [ ] Canonical BIM library URL (M1)
- [ ] Product specifications and standards per product and market (D2, D3) — pages show descriptive specs only, no numbers
- [ ] Service app store links and compatible panels (F4)
- [ ] Service plans offered in the UAE (F5)
- [ ] Approved logo files, brand guide and fonts (input 8) — interim wordmark in `Logo.tsx`

## Projects and markets

- [ ] IKEA Dubai South: year (2015 shown), local scope, contracting entity, photos (D5)
- [ ] Further UAE/GCC references with permission (C5)
- [ ] Which market sectors to keep (C4) — `proof` flag per market
- [ ] Real photography of UAE installations with alt text (D6) — illustrations used for now

## Technical (VandLabs)

- [ ] Form backend: set `NEXT_PUBLIC_FORM_ENDPOINT`; server-side validation, rate limiting, Turnstile, routing sales vs service (E3, E4, E6, K2)
- [ ] Analytics behind consent (L2) — read `getConsent()` / listen for `lsme:consent`
- [ ] Event tracking: enquiry, service request, phone tap, WhatsApp tap, download, BIM click (L3)
- [ ] Legal review of privacy notice, terms and cookie policy (G1–G3)
- [ ] Hosting/CDN near the Gulf, security headers, WAF (I4, K3)
- [ ] Redirect map from the old site (H4); submit sitemap (H2)
