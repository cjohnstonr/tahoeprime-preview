# CONTENT_TODO — Tahoe Prime

Everything below is a **placeholder awaiting the client (Jovanah McKinney / Tahoe Prime)**.
Per content-integrity rules (constitution §8), no sales figure, price, testimonial, license
number, or contact detail was invented — each renders as an obvious styled token so the layout
is fully judgeable today, and a developer can swap the token for the real value in minutes.

**Almost everything lives in one file:** `src/content.ts`. Edit the value, and every section
that consumes it updates. Media replacements go in `public/media/`.

> ### ★ HIGHEST-LEVERAGE ASSET — real property photography (§7.4 Portfolio)
> The single highest-impact thing the client can provide is **professional photography of
> actual sold/represented homes**. Every portfolio image today is honest interim *Tahoe
> scenery* (not a pictured home), which the copy states plainly — but a personal-brand
> luxury site lives or dies on showing the real work. This outranks every other item below.
> See §3.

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
- **Bio prose** (`story.body`): evocative, non-factual copy (no checkable claim — the earlier
  "fifteen years" line was removed). Confirm or replace with Jovanah's real voice/background.
- **Portrait image**: currently an **interim Tahoe lake frame** (`story-portrait.webp` — a lone
  paddleboarder on glassy water). Replace with a real editorial portrait of Jovanah (portrait
  orientation, ~900×1200 or larger).

## 3. ★ Portfolio / notable sales  — `src/content.ts` → `portfolio.items[]`  ·  `public/media/gallery-1..3.webp`
**Highest-leverage asset (see banner above).** The three frames are honest interim *settings*
(a snow-country river canyon, a Donner Lake overlook, a Crystal Bay boat aerial) — the intro says
so and asserts nothing about her business. Every area label is one of the nine verified service
areas. Per real represented home, provide:
- **Real listing/sold photography** of the home (replace `gallery-1..3.webp`).
- **Orientation matters:** the large hero cells (`span: "wide"` and `span: "full"`) expect
  **landscape** photos; a portrait-oriented photo will need a re-crop or a re-balance of the
  asymmetric grid (adjust the `span` values in `portfolio.items[]`).
- **`area`** — the real neighborhood (must stay within the nine verified service areas).
- **`meta`** — real sold price + side represented (currently `$X,XXX,XXX · Represented Seller/Buyer`).
- The grid handles 3–6 `items[]`; add or remove once real photography exists.

## 4. Testimonials  — `src/content.ts` → `testimonials.items[]`
- **2 real client quotes** (replace the self-describing placeholder text). Add a 3rd if desired.
- **`name`** + **`context`** (e.g. "Seller · Incline Village"). Testimonial text/names are never invented.

## 5. Footer compliance (LEGAL — required before launch)  — `src/content.ts` → `footer`
| Field | Placeholder now | Provide |
|---|---|---|
| Brokerage name | `To be confirmed` | licensed brokerage of record |
| CA license | `CA DRE #00000000` | real CA DRE number |
| NV license | `NV S.0000000` | real NV real-estate license number |

Equal Housing Opportunity mark and REALTOR® usage are already in place.

## 6. Contact details  — `src/content.ts` → `site.phone`, `site.phoneHref`, `site.email`
- **Phone**: `(XXX) XXX-XXXX` → real number; also update `phoneHref` (`tel:+1...`). Used in nav, contact, footer.
- **Email**: `email@tahoeprime.com` → real inbox. Used in contact + footer.

## 7. YouTube channel  — `src/content.ts` → `channel.videos[]`
- Two styled facade thumbnails (`channel-1.webp`, `channel-2.webp` — self-made frames, never
  hotlinked); each links out to the verified channel `youtube.com/@tahoeprime`. **Optional
  upgrade:** supply real video IDs + titles to turn each thumbnail into a true click-to-play
  facade embed (inject the `<iframe>` on click) and swap the interim titles.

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
