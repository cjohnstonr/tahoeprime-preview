# CONTENT_TODO — Tahoe Prime

**Status as of 2026-07-14: the build is populated with Jovanah McKinney's own published
content**, harvested from her live site (tahoeprime.com) and her YouTube channel and recorded
in `../research/verified_facts.md` (the single source of facts). Content integrity still holds:
every checkable claim on the page traces to that dossier; testimonials are verbatim (trimmed
only at sentence boundaries, never reworded); anything not published anywhere is still omitted
rather than invented.

**Almost everything lives in one file:** `src/content.ts`. Media lives in `public/media/`.

What remains below is **confirmations, one legal check, and optional refinements** — not
placeholder swaps. Nothing here blocks a review of the design; the two items marked **LEGAL**
should be resolved with Jovanah before a public launch.

---

## OPEN — resolve with the client before launch

### A. NV license number discrepancy  **(LEGAL)** — `src/content.ts` → `footer.agentLicense`
Her live-site **footer** prints `NV S.01961488` (8 digits); her **/about** and **/team** cards
print `NV S.0196488` (7 digits). We render the **footer** form (`NV S.01961488`) because it is her
current shipped compliance line — but one of the two is a typo on her own site. Confirm the
correct Nevada license number before launch and update `footer.agentLicense` if needed. The
JSON-LD identifier in `index.html` (`propertyID: "NV RED"`) must be changed to match.

### B. Listing-photo reuse rights  **(LEGAL-ish)** — `public/media/gallery-1..5.webp`
The five sold-home images are her own listing photography, self-hosted as graded WebP (she is
leaving Luxury Presence, so nothing hotlinks a CDN). One source frame (843 Tanager) carried an
"IVR" photographer watermark, which we cropped out. Confirm she holds reuse rights to the MLS
listing photos for these five closed transactions on her new marketing site.

### C. Contact-form delivery — `src/sections/Contact.tsx`
Still composes a **mailto** to `site.email` on submit (no backend, no secret). For production,
point `onSubmit` at a **Formspree** (or similar) endpoint so submissions arrive without opening
the visitor's mail client. One-line change plus the endpoint URL; no client-side secret needed.

---

## OPTIONAL — refinements when she wants them

### D. Stats refresh — `src/content.ts` → `stats[]`
The three figures are her current **published** claims: `100+` homes sold, `$100M+` total sales,
`10+` years in the market. The fourth slot is the checkable **CA · NV** positioning fact, not an
invented number. Refresh the three figures if she has newer published numbers. Do **not** add a
fourth number that isn't published.

### E. More testimonials — `src/content.ts` → `testimonials.items[]`
Two are live and verbatim: **Michelle O.** (repeat client, Northstar & Donner Lake) and
**Abigail & Richard R-S.** (buyer & seller). The dossier holds two more if a third/fourth is
wanted — **Robert & Barbara W.** (buyer) and **Natalie H.** (buyer). Keep quotes verbatim; trim
only at sentence boundaries; prefer excerpts without exclamation points (their `!` is their
voice, but our surrounding copy stays clean).

### F. Video cadence + optional click-to-play — `src/content.ts` → `channel.videos[]`
Two real videos are wired, with verbatim titles linking to their watch URLs:
`wQ1gSOWcM6Q` ("Just Listed | Palisades Tahoe Lodge 339, Olympic Valley") and
`zRZvDMe437c` ("Lake Tahoe Living"). More IDs are on hand (`pqV4MTHzC_Y`, `Sqnk2qfDDYg`,
`-bc1Ozm3VtI`). Two things she may want later: (1) a refresh cadence as she publishes new
episodes; (2) an upgrade from "link out" to a true **click-to-play facade** (inject the
`<iframe>` on click) — the self-hosted still stays the poster so we never hotlink `ytimg`.

---

## Populated — wired from her published content (no action needed)
- **Identity / positioning:** Jovanah McKinney, REALTOR®, SERHANT. Lake Tahoe (partner in The Q
  Group); CA + NV. Social URLs, YouTube handle, nine service areas.
- **Contact:** phone `(530) 414-6500` / `tel:+15304146500`, email `jovanah@tahoeprime.com`
  (nav, contact, footer, JSON-LD).
- **Stats:** 100+ / $100M+ / 10+ / CA · NV (count-up animates the three numbers).
- **Story:** real editorial portrait (`story-portrait.webp`), bio rewritten in site voice from
  dossier facts (2012 arrival from Albuquerque, decade+ CA+NV, SERHANT./Q Group, one line of
  family texture), signature preserved.
- **Portfolio:** five real closed sales with her own graded listing photography — Skislope Way
  (Truckee), Tanager St (Incline Village), Eastbourne Ct (Truckee), North Ridge Dr (Carnelian
  Bay), Shirley Canyon Rd #702 (Palisades Tahoe Lodge). Captions: address · city/state · price ·
  specs, marked **Sold**. Represented side is **not** published per listing, so it is never claimed.
- **Footer compliance:** verbatim — `Jovanah McKinney | CA DRE# 01981498 | NV S.01961488` and
  `Serhant California, Inc | CA DRE# 02440323`, plus office address, EHO mark, REALTOR®.
- **Structured data (`index.html`):** JSON-LD RealEstateAgent with real telephone, email, postal
  address (SERHANT., 201 Shirley Canyon Rd, Olympic Valley CA 96146), CA/NV license identifiers,
  and brokerage (`worksFor`).
