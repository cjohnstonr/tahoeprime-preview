# CONTENT_TODO — Tahoe Prime

Everything below is a **placeholder awaiting the client (Jovanah McKinney / Tahoe Prime)**.
Per content-integrity rules (constitution §8), no sales figure, price, testimonial, license
number, or contact detail was invented — each renders as an obvious styled token so the layout
is fully judgeable today, and a developer can swap the token for the real value in minutes.

**Almost everything lives in one file:** `src/content.ts`. Edit the value, and every section
that consumes it updates. Media replacements go in `public/media/`.

---

## 1. Credibility figures  — `src/content.ts` → `stats[]`  (renders in the Credibility strip)
| Field | Placeholder now | Provide |
|---|---|---|
| Lifetime sales volume | `$XXX` + `M+` | real closed-volume figure |
| Highest sale to date | `$X.X` + `M` | real record sale price |
| Tahoe homes closed | `XXX` + `+` | real transaction count |
| Years on the lake | `XX` | real years in the market |

The count-up animates real numbers automatically once the tokens become digits. If any metric
does not apply, delete that object from `stats[]` (the grid reflows to 3-up).

## 2. Story / bio + portrait  — `src/content.ts` → `story`  ·  `public/media/story-portrait.webp`
- **Bio prose** (`story.body`): written as evocative, non-factual copy. Confirm or replace with
  Jovanah's real background; nothing in it asserts a checkable fact, but she should own the voice.
- **Portrait image**: currently an **interim Tahoe frame** (`story-portrait.webp`). Replace with a
  real editorial portrait of Jovanah (portrait orientation, ~900×1200 or larger).

## 3. Portfolio / notable sales  — `src/content.ts` → `portfolio.items[]`  ·  `public/media/gallery-*.webp`
Each of the 4 items needs, per property:
- **Real listing/sold photography** (replace the interim Tahoe frames `gallery-boat/river/meadow/donner.webp`).
- **`name`** — the real property/address (currently a generic descriptor, e.g. "Lakefront Residence").
- **`meta`** — real sold price + side represented (currently `$X,XXX,XXX · Represented Seller/Buyer`).
- **`area`** — confirm the neighborhood (currently set to verified Tahoe regions).

## 4. Testimonials  — `src/content.ts` → `testimonials.items[]`
- **2 real client quotes** (replace the self-describing placeholder text).
- **`name`** + **`detail`** (client name + represented/neighborhood). Add a 3rd item to the array if desired.

## 5. Footer compliance (LEGAL — required before launch)  — `src/content.ts` → `footer`
| Field | Placeholder now | Provide |
|---|---|---|
| Brokerage name | `To be confirmed` | licensed brokerage of record |
| CA license | `CA DRE #00000000` | real CA DRE number |
| NV license | `NV S.0000000` | real NV real-estate license number |

Equal Housing Opportunity mark and REALTOR® usage are already in place.

## 6. Contact details  — `src/content.ts` → `site.phone`, `site.phoneHref`, `site.email`
- **Phone**: `(000) 000-0000` → real number; also update `phoneHref` (`tel:+1...`). Used in nav, contact, footer.
- **Email**: `email@tahoeprime.com` → real inbox. Used in contact + footer.

## 7. YouTube channel  — `src/content.ts` → `channel.videos[]`
- Thumbnails are self-made frames (never hotlinked) and the whole section links to the verified
  channel `youtube.com/@tahoeprime`. **Optional upgrade:** supply 3 real video IDs to turn the
  thumbnails into true click-to-play facade embeds (inject the `<iframe>` on click) and use the
  real video titles (currently interim topic descriptors).

## 8. Contact form delivery  — `src/sections/Contact.tsx`
- The form currently composes a **mailto** to `site.email` on submit (no backend, no secrets).
- **Recommended for production:** point it at a **Formspree** (or similar) endpoint so submissions
  arrive without opening the visitor's email client. One-line change in `Contact.tsx` (`onSubmit`)
  plus the endpoint URL. No secret is required client-side for Formspree's public form ID.

---

## Verified facts already wired (no action needed)
Agent name (Jovanah McKinney), brand (Tahoe Prime), CA+NV REALTOR® positioning, the four social
URLs (Instagram / YouTube / Facebook / LinkedIn), the YouTube handle, and the nine service areas
(Alpine Meadows, Crystal Bay, Donner Lake, Incline Village, North Lake Tahoe, North Shore,
Northstar, Olympic Valley, Palisades Tahoe Lodge). Hero video + all section imagery are derived
from the client's own recovered Tahoe reel.
