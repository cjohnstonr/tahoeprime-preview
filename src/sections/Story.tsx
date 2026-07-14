import { story } from "../content";
import { Reveal } from "../lib/motion";
import { Quote } from "../lib/icons";

export default function Story() {
  return (
    <section id="story" className="section-pad scroll-mt-24 bg-shore text-granite">
      <div className="container-tp">
        <div className="grid gap-x-14 gap-y-10 md:grid-cols-12">
          {/* Left column — portrait + signature anchor the whole left side so the
              pull-quote never floats over an empty half (reviewer item 4a). */}
          <div className="md:col-span-5 md:flex md:flex-col">
            <Reveal>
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
            <Reveal>
              <div className="mt-10 md:mt-auto md:pt-10">
                <div className="d-sig text-[1.7rem] text-ink">{story.signName}</div>
                <div className="eyebrow mt-2 text-granite-soft">{story.signRole}</div>
              </div>
            </Reveal>
          </div>

          {/* Right column — narrative + pull-quote */}
          <div className="md:col-span-6 md:col-start-7 md:py-2">
            <Reveal>
              <p className="eyebrow text-alpine">{story.eyebrow}</p>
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
                <p className="d-quote text-ink">{story.pullquote}</p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
