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
band)→ how(shore)→ channel(snow)→ contact(ink)→ footer(ink). Proof sits on ink (round-4): the sold
work reads as art on gallery walls, and it breaks the story→proof→voices three-light run on mobile
into light→dark→light. No gradients except the hero's bottom scrim (black→transparent ≤40%).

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
| place-reno (Two States) | RENO city + snowcaps @14.5 | `crop=1920:740:0:120` |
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

## Token tuning recorded

None of the six §4 hexes were changed — the palette is used exactly as specified. Only
opacity/tint *derivations* of them were added (listed above) for muted text, hairlines, and
layered dark panels. Reason to change a base hex would be recorded here; there was none.
