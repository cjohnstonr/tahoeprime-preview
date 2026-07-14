import { place } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";

type Chapter = (typeof place.chapters)[number];

function PlaceCard({ c, big }: { c: Chapter; big?: boolean }) {
  return (
    <figure className="group relative overflow-hidden">
      <img
        src={c.img}
        alt={c.alt}
        width={big ? 1600 : 1280}
        height={big ? 800 : 1600}
        loading="lazy"
        className={`w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
          big ? "aspect-[4/5] md:aspect-[21/9]" : "aspect-[4/5]"
        }`}
      />
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-t to-transparent ${
          big ? "from-ink/85 via-ink/15" : "from-ink/95 via-ink/45"
        }`}
      />
      <figcaption className={`absolute inset-x-0 bottom-0 ${big ? "p-7 md:p-10" : "p-6"}`}>
        <p className="eyebrow text-brass-bright">{c.kicker}</p>
        <p className={`mt-3 max-w-[34ch] text-snow ${big ? "d-quote" : "font-display text-[1.25rem] leading-snug"}`}>
          {c.line}
        </p>
      </figcaption>
    </figure>
  );
}

export default function Place() {
  return (
    <section id="tahoe" className="section-pad scroll-mt-24 bg-ink text-snow">
      <div className="container-tp">
        <Reveal>
          <div className="max-w-[52ch]">
            <p className="eyebrow text-brass-bright">{place.eyebrow}</p>
            <h2 className="d-section mt-6 text-snow">{place.title}</h2>
            <p className="lead mt-6 text-snow/65">{place.intro}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 md:mt-16">
            <PlaceCard c={place.chapters[0]} big />
          </div>
        </Reveal>

        <StaggerGroup className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-6 md:grid-cols-3">
          {place.chapters.slice(1).map((c) => (
            <StaggerItem key={c.kicker}>
              <PlaceCard c={c} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal>
          <div className="mt-16 border-t border-[color:var(--line-snow)] pt-8">
            <p className="eyebrow mb-5 text-snow/45">Where she works</p>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-3">
              {place.areas.map((a, i) => (
                <li key={a} className="flex items-center gap-4 text-snow/80">
                  <span className="font-display text-[1.05rem] tracking-tight">{a}</span>
                  {i < place.areas.length - 1 && <span aria-hidden className="text-brass/70">·</span>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
