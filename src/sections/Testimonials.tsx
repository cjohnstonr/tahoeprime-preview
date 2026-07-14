import { testimonials } from "../content";
import { Reveal } from "../lib/motion";
import { Quote } from "../lib/icons";

export default function Testimonials() {
  return (
    <section className="section-pad bg-ink text-snow">
      <div className="container-tp">
        <Reveal>
          <p className="eyebrow text-brass-bright">{testimonials.eyebrow}</p>
          <h2 className="d-section mt-5 max-w-[16ch] text-snow">{testimonials.title}</h2>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-20 md:mt-24 md:grid-cols-12">
          {testimonials.items.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 0.08}
              className={i === 0 ? "md:col-span-7" : "md:col-span-6 md:col-start-7 md:mt-16"}
            >
              <figure>
                <Quote className="h-8 w-12 text-brass/80" />
                <blockquote className="d-quote mt-6 text-snow/92">{t.quote}</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="h-px w-8 bg-brass" />
                  <span>
                    <span className="block font-display text-lg text-snow" style={{ fontWeight: 440 }}>
                      {t.name}
                    </span>
                    <span className="eyebrow mt-1 block text-snow/50">{t.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
