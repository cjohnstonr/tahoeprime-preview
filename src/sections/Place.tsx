import { place } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";
import { noWidow } from "../lib/text";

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
      {/* Big-band scrim stays dense through the bottom ~24% (the whole caption) so the
          kicker + line hold over a bright frame like the Carson Range snowfield, then
          clears the imagery above — reviewer round-6 item 2 (measured). */}
      <div
        aria-hidden
        className={`absolute inset-0 to-transparent ${
          big
            ? "bg-[linear-gradient(to_top,rgba(11,29,38,0.9)_0%,rgba(11,29,38,0.66)_40%,rgba(11,29,38,0.2)_60%,transparent_84%)]"
            : "bg-gradient-to-t from-ink/95 via-ink/45"
        }`}
      />
      <figcaption className={`absolute inset-x-0 bottom-0 ${big ? "p-7 md:p-10" : "p-6"}`}>
        {/* w-fit so the box matches the glyphs, not the card. Snow at BOTH breakpoints —
            eyebrow colour follows its ground (index.css): snow over photography, because
            brass can't clear 4.5:1 over a bright band within §4's scrim ceiling. */}
        <p className="eyebrow w-fit text-snow">{c.kicker}</p>
        {/* noWidow binds the final two words so the display line never strands one word at
            390px; the place names themselves are bound with nbsp in content.ts so the breaker
            can't fracture "Incline Village". d-quote already carries text-wrap:balance. */}
        <p className={`mt-3 max-w-[34ch] text-snow ${big ? "d-quote" : "font-display text-[1.25rem] leading-snug"}`}>
          {noWidow(c.line)}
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
          {/* Two-column header on desktop (title left, intro right at baseline) — same
              canvas-using treatment as Portfolio so the wide header band isn't a
              left-clinging column over dead color; stacks on mobile. */}
          <div className="grid gap-x-12 gap-y-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow text-brass-bright">{place.eyebrow}</p>
              <h2 className="d-section mt-6 text-snow">{place.title}</h2>
            </div>
            <p className="lead text-snow/65 md:col-span-5 md:pb-1.5">{place.intro}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 md:mt-16">
            <PlaceCard c={place.chapters[0]} big />
          </div>
        </Reveal>

        {/* Two chapters read as two intentional cinematic bands; three or more fall
            back to a lead + two-up grid. Guards against an orphaned half-width card
            when the reselected imagery only supports two place frames (round-4). */}
        {place.chapters.length === 2 ? (
          <Reveal>
            <div className="mt-6">
              <PlaceCard c={place.chapters[1]} big />
            </div>
          </Reveal>
        ) : (
          <StaggerGroup className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {place.chapters.slice(1).map((c) => (
              <StaggerItem key={c.kicker}>
                <PlaceCard c={c} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}

        <Reveal>
          <div className="mt-16 border-t border-[color:var(--line-snow)] pt-8">
            <p className="eyebrow mb-5 text-snow/55">Where she works</p>
            <ul className="area-ribbon text-snow/80">
              {place.areas.map((a) => (
                <li key={a} className="font-display text-[1.05rem] tracking-tight">{a}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
