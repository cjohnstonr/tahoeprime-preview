import { testimonials } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";
import { Quote } from "../lib/icons";

export default function Testimonials() {
  return (
    <section className="section-pad bg-ink text-snow">
      <div className="container-tp">
        <Reveal>
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="eyebrow text-brass-bright">{testimonials.eyebrow}</p>
              <h2 className="d-section mt-5 max-w-[16ch] text-snow">{testimonials.title}</h2>
            </div>
            <Quote className="hidden h-14 w-20 shrink-0 text-brass/25 md:block" />
          </div>
        </Reveal>

        {/* Two columns fill the dark field and cap each quote's height; a brass
            hairline + client-context slot anchors each (reviewer P5). */}
        <StaggerGroup className="mt-14 grid gap-x-16 gap-y-14 md:mt-20 md:grid-cols-2">
          {testimonials.items.map((t, i) => (
            <StaggerItem key={i}>
              <figure className="flex h-full flex-col border-t border-[color:var(--hairline)] pt-7">
                <p className="eyebrow text-brass-bright">{t.context}</p>
                <blockquote className="d-quote mt-6 text-snow/90">{t.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="h-px w-8 bg-brass" />
                  <span className="font-display text-lg text-snow" style={{ fontWeight: 440 }}>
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
