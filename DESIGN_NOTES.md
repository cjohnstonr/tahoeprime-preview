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
hero(video)→ credibility(ink)→ story(shore)→ proof(snow)→ voices(ink)→ place(ink imagery band)
→ how(shore)→ channel(snow)→ contact(ink)→ footer(ink). No gradients except the hero's bottom
scrim (black→transparent ≤40%).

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

## Imagery grade

All stills + both hero videos share one gentle bake: `eq=saturation=0.94:contrast=1.04` (ffmpeg,
build-time). The footage is already one shoot (the recovered hero reel) — this is polish, not
rescue. Every `<img>` gets width/height (CLS <0.05), lazy below the fold, meaningful alt.

## Token tuning recorded

None of the six §4 hexes were changed — the palette is used exactly as specified. Only
opacity/tint *derivations* of them were added (listed above) for muted text, hairlines, and
layered dark panels. Reason to change a base hex would be recorded here; there was none.
