import { testimonials } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";
import { Quote } from "../lib/icons";
import { noWidow } from "../lib/text";

export default function Testimonials() {
  return (
    // Light section (reviewer item 6) so it no longer runs ink-into-ink with the
    // Tahoe band that follows — restores the §4 dark/light alternation.
    <section className="section-pad bg-shore text-granite">
      <div className="container-tp">
        <Reveal>
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="eyebrow text-alpine">{testimonials.eyebrow}</p>
              <h2 className="d-section mt-5 max-w-[16ch] text-ink">{testimonials.title}</h2>
            </div>
            <Quote className="hidden h-14 w-20 shrink-0 text-brass/25 md:block" />
          </div>
        </Reveal>

        {/* Two columns; each anchored by a brass hairline + a client-context slot.
            Rag control (balance + hyphens:none) lives in the .d-quote CSS class so it
            survives a real-quote swap — reviewer round-6 item 3. */}
        <StaggerGroup className="mt-14 grid gap-x-16 gap-y-14 md:mt-20 md:grid-cols-2">
          {testimonials.items.map((t, i) => (
            <StaggerItem key={i}>
              <figure className="flex h-full flex-col border-t border-[color:var(--hairline-strong)] pt-7">
                <p className="eyebrow text-brass-deep">{t.context}</p>
                {/* noWidow is visual-only (nbsp), so the client's verbatim words are unchanged
                    — it only stops the last word stranding on its own row at 390px. */}
                <blockquote className="d-quote mt-6 text-ink">{noWidow(t.quote)}</blockquote>
                {/* mt-auto on desktop drops both attributions to a shared baseline so the
                    unequal-length quotes don't leave the shorter one's name floating high
                    (the two columns stretch to equal height in the grid). */}
                <figcaption className="mt-8 flex items-center gap-4 md:mt-auto md:pt-8">
                  <span className="h-px w-8 bg-brass" />
                  <span className="font-display text-lg text-ink" style={{ fontWeight: 440 }}>
                    {t.name}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
