import { story } from "../content";
import { Reveal } from "../lib/motion";
import { Quote } from "../lib/icons";
import { noWidow } from "../lib/text";

export default function Story() {
  // Explicit two-row grid on desktop so the three blocks place independently of DOM
  // order: portrait top-left (row 1), narrative spanning the full right column (both
  // rows), signature bottom-left (row 2, self-end). DOM order is portrait → narrative
  // → signature, which is ALSO the correct single-column mobile reading order: the
  // letter-style sign-off (§7.3) CLOSES the first-person story instead of opening it.
  // (Before, the signature lived in the left column and rendered right after the
  // portrait — so on mobile it appeared BEFORE the story it was meant to sign off.)
  return (
    <section id="story" className="section-pad scroll-mt-24 bg-shore text-granite">
      <div className="container-tp">
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-12 md:[grid-template-rows:auto_1fr]">
          {/* Portrait — top-left */}
          <Reveal className="md:col-span-5 md:col-start-1 md:row-start-1 md:self-start">
            <figure className="relative">
              <img
                src="/media/story-portrait.webp"
                alt={story.portraitAlt}
                width={900}
                height={1200}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top md:aspect-[3/4]"
              />
              <span aria-hidden className="absolute left-0 top-0 h-14 w-px bg-brass/70" />
              <figcaption className="mt-4 flex items-center gap-3 text-xs tracking-wide text-granite-soft">
                <span className="h-px w-6 bg-brass" />
                Lake Tahoe — California &amp; Nevada
              </figcaption>
            </figure>
          </Reveal>

          {/* Narrative + pull-quote — right column, spanning both rows so it defines the
              section height and the signature can settle against its lower edge. */}
          <div className="md:col-span-6 md:col-start-7 md:row-span-2 md:py-2">
            <Reveal>
              <p className="eyebrow text-alpine">{story.eyebrow}</p>
              {/* HAND-BROKEN, not reflowed: the title is a rhetorical parallel ("You are not
                  hiring a listing. / You are hiring judgment.") and letting it wrap starts the
                  second sentence mid-line, destroying the very structure the line is built on.
                  Each sentence gets its own block so the parallel survives at BOTH breakpoints
                  (§1 — the phone is not an afterthought). Sentences still wrap internally. */}
              {/* DO NOT split this title into per-sentence blocks, and DO NOT noWidow() it.
                  Both were tried and both STRAND "You are" on its own row at 1440: the narrative
                  column is ~536px, so at d-section size neither sentence ("You are not hiring a
                  listing." = 29ch) fits on one line, and binding "hiring judgment." into an atom
                  removes the only other break point. A single balanced h2 wraps to
                  "You are not hiring / a listing. You are / hiring judgment." — no single-word
                  line, which is the Gate 8 test. The rhetorical parallel would read better
                  hand-broken, but not at the cost of a widow; fixing BOTH needs a smaller
                  type size or a wider column — see HANDOFF.md. */}
              <h2 className="d-section mt-6 max-w-[18ch] text-ink">{story.title}</h2>
            </Reveal>

            <div className="mt-9 space-y-6 text-[1.02rem] leading-relaxed text-granite body-measure">
              {story.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <blockquote className="mt-12 border-l border-brass/40 pl-7">
                <Quote className="mb-4 h-6 w-9 text-brass" />
                <p className="d-quote text-ink">{noWidow(story.pullquote)}</p>
              </blockquote>
            </Reveal>
          </div>

          {/* Letter-style sign-off (§7.3) — the first name set large in Fraunces italic
              reads as a signature closing the first-person story; the typed name +
              credential sit beneath it. Bottom-left on desktop (row 2, self-end) so it
              balances the tall narrative; last-in-DOM so it closes the story on mobile.
              On mobile a hairline + extra top space give it the pause of a sign-off.
              No new font family — Fraunces italic only (§4 two-family cap). */}
          <Reveal className="md:col-span-5 md:col-start-1 md:row-start-2 md:self-end">
            <div className="mt-6 border-t border-[color:var(--hairline)] pt-9 md:mt-0 md:border-t-0 md:pt-0">
              <div className="d-sig text-ink leading-[0.9] text-[clamp(3.1rem,6vw,4.4rem)]" style={{ fontWeight: 340 }}>
                {story.signName.split(" ")[0]}
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-brass" />
                <div>
                  <div className="font-display text-[1.05rem] leading-tight text-ink" style={{ fontWeight: 470 }}>
                    {story.signName}
                  </div>
                  <div className="eyebrow mt-1 text-granite-soft">{story.signRole}</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
