# Tahoe Prime — Design Notes

*The design engineer's contract with themselves. Written before scaffolding (constitution §9.1).*

## The one-sentence standard (memorized)

> A bespoke personal-brand site that makes a $3M Lake Tahoe homeowner feel — in the first
> three seconds — that this agent operates a full tier above anyone else they've spoken to,
> and makes the agent want to text the link to every past client the day it goes live.

The site is a **status-and-trust transfer**, not a brochure. The agent is the star, Tahoe is
the stage, listings are the evidence. Remove every listing and it still sells *her*.

## Type system (Pairing A — confirmed)

- **Display:** Fraunces Variable (optical sizing on, weights 300–400 at large sizes, never
  above 500). Warm, high-craft modern serif — reads editorial/luxury, doesn't fight the bright
  natural Tahoe photography the way a cold Didone would.
- **UI / body:** Hanken Grotesk Variable — quiet, humanist, excellent at 16–18px.
- Two families total. Weights used: Fraunces 300/380/440, Hanken 400/500/600 → 6 axis
  positions but two font files (both variable), `font-display: swap`, self-hosted via
  `@fontsource-variable/*` (zero external requests). Fraunces woff2 preloaded (it draws the H1/LCP text).
- Fluid display: hero H1 `clamp(2.6rem, 6.6vw, 5.75rem)`; section titles `clamp(2rem, 4.4vw, 3.4rem)`.
  Display line-height 0.98–1.08, tracking −0.02em. Eyebrows 11–12px, +0.16em, uppercase, muted — the luxury signature.

## Color (tokens are law — §4 kept as given, plus documented derivations)

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#0B1D26` | deep lake blue-black; dark sections, display on light |
| `--granite` | `#2E3538` | body text on light |
| `--alpine` | `#41554B` | muted pine; sparing support |
| `--shore` | `#EDE6DC` | warm sand/paper; light section bg (never pure white) |
| `--snow` | `#FAF9F6` | near-white; text on dark, alt light bg |
| `--brass` | `#B08D57` | THE single accent — rules/underlines/small marks, <5% of any viewport |

Derived (documented, not new colors): `--ink-2 #0E2530` (a hair lifted ink for layered dark
panels), `--granite-soft #5B6468` (muted body/caption on light — checked AA on `--shore`/`--snow`),
`--snow-soft rgba(250,249,246,0.68)` (muted text on dark — AA on `--ink`), `--hairline
rgba(176,141,87,0.30)` (brass hairline rules), `--line-ink rgba(11,29,38,0.12)` (quiet dividers on light).

**Contrast checks (must hold):** `--granite` on `--shore` ≈ 9.4:1 ✓; `--granite-soft #5B6468`
on `--shore` ≈ 4.7:1 ✓ (AA); `--snow` on `--ink` ≈ 15:1 ✓; `--snow-soft` on `--ink` ≈ 8:1 ✓;
`--brass` on `--ink` ≈ 5.3:1 ✓ (AA for the small/labels it's used on). Brass is never used for
body text on light (fails AA there) — only rules, small caps labels on dark, and large display accents.

**Pacing:** alternate dark (`--ink`) and light (`--shore`/`--snow`) sections for cinematic rhythm:
hero(video)→ credibility(ink)→ story(shore)→ proof(ink gallery)→ voices(shore)→ place(ink imagery
band)→ how(shore)→ channel(snow, dark-anchored)→ contact(ink)→ footer(ink). Proof went to ink
(round-4). The channel band went to ink in round-5 (to kill the how→channel two-light run) but that
created a three-ink tail (channel→contact→footer); round-6 resolves BOTH by making the channel band
LIGHT (`--snow`, distinct from How's `--shore`) while its two episode covers are large, ink-framed,
heavily-scrimmed DARK cards that carry the section's visual mass. Net tail: light → light-with-dark-
anchors → ink closer → footer — neither "two identical lights" nor "three darks," a deliberate step
DOWN into the ink Contact. Gradients: the hero's full-bleed bottom wash stays ≤40% (keeps the image
bright, §4), plus focused text-legibility scrims that peak higher locally — a radial vignette behind
the hero copy, and a denser bottom band on the big Place cards — so the white hero eyebrow (5.7:1)
and the white "Two States" kicker (6.1:1) clear a measured 4.5:1 over their bright frames (see the
eyebrow-contrast note below).

## Space & motion

- 8pt grid. Section padding `clamp(6rem, 12vw, 10rem)` desktop feel, floor ~4.5rem mobile.
  Content max-width 1240px; imagery may go full-bleed.
- Editorial asymmetry is the default: offset two-column story, overlapping numbers, an
  asymmetric proof gallery (not equal cards). 3-equal-cards grid is banned as a default.
- Motion: Framer Motion (`motion/react`), transform+opacity only, entrance opacity 0→1 +
  translateY 24→0, 600ms, ease `[0.16,1,0.3,1]`, `once:true` at ~20% in-view; stagger 70ms
  (≤6 kids); stat count-up once ≤1.2s; header transparent→`--ink`/blur after ~80vh. Full
  `prefers-reduced-motion`: entrances become instant, count-ups render finals, video keeps
  playing (ambient) but no scale.

## Imagery grade — the ONE chain (recorded; §4 "one shoot")

Every still, both hero posters, and both hero videos pass through a single ffmpeg grade chain
that pulls the warm-turquoise summer frames and the washed/cool winter frames into one muted,
matte, slightly-desaturated alpine palette — then a lanczos downscale + light unsharp for crispness:

```
GRADE = eq=saturation=0.66:contrast=1.065:gamma=0.98,
        colorbalance=rs=0.03:bs=-0.03:rh=-0.02:bh=0.025,
        curves=all='0/0.022 1/0.96'
POST  = scale=<w>:-1:flags=lanczos, unsharp=5:5:0.5:5:5:0.0
```

- `saturation=0.66` mutes the electric turquoise toward a common muted alpine key.
- `colorbalance` puts a warm shadow / cool-highlight split on ALL frames — the unifier.
- `curves` lifts blacks to 0.022 and pulls whites to 0.96 (a film-matte that tames blown/washed frames).
- Verified via a montage of all final stills before wiring (reviewer round-3 method).

**Frame selection — cool-alpine one-shoot (round-4, selection over correction).** A single grade
chain cannot pull a golden-hour frame cool without breaking it, so every warm frame was *dropped,
not corrected*: the golden Palisades meadow and the summer pier are gone from the site entirely, and
the grade only ever sits on already-cool frames. Nine distinct compositions, chosen from a
contact-sheet survey of the whole master:

| Slot | Scene @ master ts | Crop |
|---|---|---|
| hero (poster + 1080 video) | LAKE boulder vista, boomerang ~1–4.5s | landscape, boulder bottom-left |
| hero mobile (poster + 720 video) | same LAKE, re-anchored to boulder side | `crop=608:1080:0:0` of graded 1080 |
| story-portrait | LAKE, misty single paddleboarder @1.0 | `crop=810:1080:510:0` (900×1200) |
| place-lake (North Shore) | LAKE, abstract turquoise shallows @3.8 | `crop=1920:470:0:610` |
| place-reno (Two States) | RENO snowcapped peaks @14.5 (round-5: cropped off the city — urban diluted the alpine register) | `crop=1920:440:0:120` |
| gallery-1 (Northstar) | RIVER winter canyon @27.0 | full |
| gallery-2 (Donner Lake) | DONNER lake-reveal @12.5 | full |
| gallery-3 (Crystal Bay) | BOAT aerial on turquoise @23.5 | full |
| channel-1 (Market Report) | DONNER dome + pines @9.5 | full |
| channel-2 (Season Ahead) | SKI overhead lift line @18.3 | `crop=1536:864:200:120` |

LAKE carries three distinct crops (vista / misty-single / abstract-shallows) and DONNER two
(lake-reveal vs dome-and-pines — same high country, different subject, the one intentional echo);
every other scene is used once. Place is two chapters, not three — no golden valley frame survives
the grade, and the ski-country areas stay claimed in the areas ribbon + portfolio. **Mobile hero**
is re-anchored to the boulder/snowcap side so the upper third carries crisp peaks instead of empty
sky (round-4 item 3), cropped from the already-graded 1080 boomerang (no double-grade), ~1.6× upscale
on a 390px phone. Verified before wiring via a 3×3 montage of all nine shipping stills: one cool
family, zero true near-dups. Every `<img>` gets width/height (CLS <0.05), lazy below the fold, alt.

## Per-image saturation equalization (round-5, measured)

The single grade chain unifies contrast/curves/color-balance, but SATAVG (mean saturation) still ran
4.2–29.3 across the set — the turquoise-water aerials read *electric* next to the muted snow/forest
frames. Fix (reviewer round-5 item 2): measure every shipping image's SATAVG
(`ffprobe -f lavfi -i "movie=<f>,format=rgb24,signalstats" -show_entries frame_tags=lavfi.signalstats.SATAVG`),
then bake a per-image `eq=saturation=<m>` on top of the grade so every image lands within ±15% of the
family median. Turquoise came DOWN to muted-but-still-blue (the electric fix); near-greyscale
snow/forest went UP only as far as looks natural; the river was capped so its teal ribbon never
re-electrifies (a full boost would recreate the very problem). Result: spread collapsed from a
25.1-point range to 4.7 — 11.97–15.22, median 13.98, ±15% band 11.88–16.07 — **all ten in band**.

| image | before | ×sat | after |
|---|---|---|---|
| hero-poster.jpg | 29.31 | 0.52 | 15.19 |
| gallery-3 (Crystal Bay boat) | 20.34 | 0.70 | 15.22 |
| place-lake (shallows) | 26.54 | 0.55 | 14.88 |
| story-portrait | 28.11 | 0.52 | 14.61 |
| place-reno (alpine peaks) | 14.79¹ | 0.95 | 14.03 |
| gallery-2 (Donner) | 9.91 | 1.35 | 13.92 |
| channel-1 (Donner) | 9.92 | 1.35 | 13.75 |
| channel-2 (ski) | 4.23 | 2.90 | 12.69 |
| hero-poster-mobile.jpg | 21.61 | 0.56 | 12.23 |
| gallery-1 (Northstar river) | 5.08 | 2.25 | 11.97 |

¹ the new alpine-peaks frame (round-5 item 3), measured fresh at base grade. Hero videos (1080/720)
carry the same ×0.52 / ×0.55 so the fade-in matches the poster. Verified by measurement AND by a 5×2
montage read before wiring — one muted alpine shoot, no electric outlier.

## Hero eyebrow contrast (round-5, measured ≥4.5:1)

The desktop eyebrow "LAKE TAHOE · CALIFORNIA & NEVADA" crosses the bright snowcap horizon, where a
brass mark cannot clear WCAG 4.5:1 at any §4-legal scrim. Fix (reviewer round-5 item 1): white on
desktop (`md:text-snow`; brass kept on mobile, where it passes over the darker turquoise it crosses)
+ a focused radial vignette behind the copy (peaks locally, blends to transparent, leaves the
right-hand vista bright — a text-legibility scrim, not an image wash). The eyebrow `<p>` is `w-fit`
so its box matches the glyphs; a full-width `<p>` box made a naive sampler read bright water far to
the right of the text. Measured by `tools/measure_eyebrow_contrast.mjs` (hides the ink, samples the
rendered background, computes WCAG contrast vs the palest pixels): **5.73:1 vs the p99-palest pixel,
5.26:1 vs the single brightest pixel, 7.61:1 mean** — PASS.

## Token tuning recorded

None of the six §4 hexes were changed — the palette is used exactly as specified. Only
opacity/tint *derivations* of them were added (listed above) for muted text, hairlines, and
layered dark panels. Reason to change a base hex would be recorded here; there was none.

## Round 8 — content population (dossier-sourced, 2026-07-14)

The placeholder tokens were replaced with Jovanah's **own published content**, harvested from her
live site (tahoeprime.com) and YouTube into `../research/verified_facts.md` — the single source of
facts. Rule for the round: **content swap only, plus the specific tag removals below. No layout,
type, motion, or token changes** — same components, same spacing, same grade discipline. Integrity
held: every checkable claim traces to the dossier; testimonials are verbatim (trimmed only at
sentence boundaries); anything unpublished stays omitted. Our own copy keeps zero exclamation
points — a client's verbatim `!` is their voice, and we chose excerpts that avoid it where a clean
boundary allowed.

What changed, section by section:
- **Story:** the "INTERIM — PORTRAIT TO FOLLOW" overlay tag was deleted and the real editorial
  portrait wired (`story-portrait.webp`, she's on a dock lakeside). Bio rewritten in site voice
  from dossier facts only; signature block unchanged.
- **Portfolio:** five real closed sales replace the interim scenery, populated into the existing
  `span` vocabulary (`wide, tall, wide, tall, full` — two asymmetric rows over a full band,
  descending by price). The per-item brass tag changed from "Interim setting" → **"Sold"**.
  Captions are address · city/state · price · specs; the represented side is **not** published per
  listing, so it is never claimed.
- **Testimonials:** two verbatim client quotes (Michelle O.; Abigail & Richard R-S.).
- **Footer:** the dt/dd license table was replaced by two **verbatim** whole-string lines so the
  pipe-delimited regulatory disclosure survives intact (`… | CA DRE# … | NV S.…`). EHO + REALTOR®
  retained.
- **Channel:** two real videos — verbatim titles, each card links to its **own** watch URL
  (`v.href`, not the channel URL). Stills are self-hosted graded frames from her tours; never a
  hotlinked `ytimg` thumbnail.
- **`index.html`:** JSON-LD gained real `telephone`, `email`, `address`, CA/NV license
  `identifier`s, and `worksFor` (brokerage). Hero support line now names SERHANT. Lake Tahoe.

### Round-8 grades are GENTLER than the locked round-5 family grade
The round-5 grade table above (hero/place/channel/gallery-1..3) describes the **now-superseded
interim scenery** under the heavy alpine-desaturation family grade. That grade exists to make a
dozen *mood* frames read as one muted shoot. Real listing photos and a real portrait have a
different job: they must stay **appealing and true**, not muted into sameness. So Round-8 media
uses three lighter grades, calibrated by eye against the originals:
- **`HOME_GRADE`** (5 portfolio homes): `eq=saturation=0.86:contrast=1.035:gamma=0.99` + a slight
  cool colorbalance + a gentle black-lift curve. Homes stay warm and inviting; the set still reads
  as one collection.
- **`PORTRAIT_GRADE`** (portrait): `eq=saturation=0.93:contrast=1.02:gamma=0.995` + a whisper of
  cool balance. Skin stays true; nothing is pushed.
- **`CHANNEL_GRADE`** (2 interior stills): closer to the family desaturation so the dark
  scrimmed cards keep their visual mass, but not so heavy the interiors turn murky.

The `place-*` frames (Sense of Place) remain **mood**, so they keep the round-5 family grade — they
were not repopulated. The eyebrow-contrast measurement above still governs the hero (unchanged).

## Round 9 — craft pass (mobile-primary fixes, desktop canvas, measured a11y)

A screenshot audit at 390/1440 plus an independent design-director review drove six changes.
Nothing here touched the tokens, the motion doctrine, the content, or the hero/video/LCP path.

**Imagery — the round-8 HOME_GRADE table above is AMENDED for two frames.** HOME_GRADE
(`saturation=0.86`) kept the homes "appealing and true", but measurement showed two daylight
frames still sat outside the muted family (SATAVG: hero 13.3, place 14.0–14.9 vs **gallery-1
19.6**, **gallery-3 25.2**) — on the ink gallery band they read as bright MLS thumbnails, the
one place §4's "one shoot" law visibly broke. Fixed with the round-5 equalization method: a
measured `eq=saturation` on top of each image's existing HOME_GRADE (color-balance/contrast
preserved, so they stay consistent with the untouched gallery-2/4/5):

| image | before | ×sat | after |
|---|---|---|---|
| gallery-1 (Skislope) | 19.65 | 0.75 | 15.32 |
| gallery-3 (Eastbourne) | 25.25 | 0.57 | 14.70 |

Whole outdoor set now clusters **13.3–15.3**. The homes land at the TOP of the family band
(~15), not at the mood frames' ~14 — so "appealing, not muted into sameness" still holds.
gallery-2 (13.6) / gallery-4 (10.8, a dusk frame — naturally lower) / gallery-5 (13.8) were
already in-family and were NOT touched.

**Layout / composition**
- **Story (mobile):** the letter-style sign-off (§7.3) used to render right after the portrait —
  i.e. BEFORE the story it closes — because it lived in the left column and mobile collapses to
  source order. The section is now an explicit two-row grid so placement is independent of DOM
  order: portrait top-left, narrative spanning the right column, signature bottom-left/self-end.
  DOM order (portrait → narrative → signature) is now also the correct mobile reading order.
  **Do not re-nest the signature inside the portrait column** — that reintroduces the bug.
- **Portfolio + Place (desktop):** headers are two-column (title left, intro right at the title's
  baseline) so the 1440 canvas is used instead of a left-clinging column over a dead field.
- **Credibility (desktop):** the narrative column centers vertically against the taller off-axis
  stat grid, closing the empty lower-left field.
- **Testimonials (desktop):** `md:mt-auto` on the figcaption drops both attributions to a shared
  baseline so unequal-length quotes don't leave the shorter name floating.
- **Approach (mobile):** a hairline separates the two stacked tracks (mirrors the desktop rule).
- **Section padding:** mobile floor 3.75rem → **4.25rem** — §4 mandates "never under 4rem mobile".

**Accessibility (measured).** `text-snow/40` (~3.6:1) and `/45` (~4.29:1) on `--ink` failed AA;
raised to `/55` (~5.7:1). Contact placeholders `/30` (~2.8:1) → `/45`. Lighthouse accessibility
**96 → 100**. A11Y FLOOR: keep readable snow-on-ink labels at ≥ `/55` (noted in index.css).

**Deliberately NOT changed** (reviewer suggestions rejected, with cause):
- *"Add a record/highest-sale stat, drop CA · NV"* — `verified_facts.md` publishes only three
  figures and explicitly forbids inventing a fourth or labelling anything a record. The three
  round numbers are her REAL published claims; CA · NV is the sanctioned checkable fourth slot.
- *"Make the Channel band dark"* — that recreates the three-ink tail (Channel→Contact→Footer)
  the round-6 note above deliberately solved. Channel stays `--snow` with dark episode covers.
- *"Trim the `|` in the YouTube episode title"* — titles are reproduced verbatim.

### Two content-integrity fixes during the swap
- **Watermark removed:** the 843 Tanager source frame carried an "IVR" photographer watermark in
  the bottom-left. Re-cropped the source (`crop=1086:670:0:0`) before re-grading so `gallery-2.webp`
  ships clean — republishing a third-party watermark is not acceptable, and photo-reuse rights are
  logged in CONTENT_TODO regardless.
- **Alts corrected to what's actually in frame:** two draft alts overclaimed a water view (Tanager
  "on the Nevada shore"; North Ridge "above the lake's west shore"). Both homes are forested with
  no lake in the frame, so the alts were rewritten to describe the real image (trees; dusk glow
  among pines). Alt text is a claim like any other.
