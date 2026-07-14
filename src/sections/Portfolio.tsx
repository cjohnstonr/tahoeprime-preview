import { portfolio } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-pad scroll-mt-24 bg-snow text-granite">
      <div className="container-tp">
        <Reveal>
          <div className="max-w-[52ch]">
            <p className="eyebrow text-alpine">{portfolio.eyebrow}</p>
            <h2 className="d-section mt-6 text-ink">{portfolio.title}</h2>
            <p className="lead mt-6 text-granite-soft">{portfolio.intro}</p>
          </div>
        </Reveal>

        {/* Four frames in an asymmetric editorial grid (wide landscape alternating
            with tall crop). Titles are the verified REGION shown — honest for
            scenery; no building noun is implied. */}
        <StaggerGroup className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:mt-20 md:grid-cols-12">
          {portfolio.items.map((it, i) => {
            const wide = it.span === "wide";
            return (
              <StaggerItem key={i} className={wide ? "md:col-span-8" : "md:col-span-4"}>
                <figure className="group">
                  <div className="overflow-hidden bg-shore-2">
                    <img
                      src={it.img}
                      alt={it.alt}
                      width={wide ? 1280 : 900}
                      height={wide ? 800 : 1125}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                        wide ? "aspect-[16/10]" : "aspect-[4/5]"
                      }`}
                    />
                  </div>
                  <figcaption className="mt-5 border-t border-[color:var(--line-ink)] pt-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.4rem] leading-tight text-ink" style={{ fontWeight: 440 }}>
                        {it.area}
                      </h3>
                      <span className="eyebrow whitespace-nowrap text-brass">Interim setting</span>
                    </div>
                    <div className="mt-2 text-sm tracking-wide text-granite-soft">{it.meta}</div>
                  </figcaption>
                </figure>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
