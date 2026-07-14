import { portfolio } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";

export default function Portfolio() {
  // Dark "gallery wall" — proof shown as art on ink (§7.4), and the switch to dark
  // also breaks the Story→Proof→Voices three-light run on mobile into light→dark→light
  // (reviewer round-4 item 8).
  return (
    <section id="portfolio" className="section-pad scroll-mt-24 bg-ink text-snow">
      <div className="container-tp">
        <Reveal>
          {/* Two-column header on desktop — title left, intro set to the RIGHT at the
              title's baseline — so the wide canvas carries editorial tension instead of a
              left-clinging column over a dead right field (desktop reads designed, not
              stretched-mobile). Collapses to a single stacked column on mobile. */}
          <div className="grid gap-x-12 gap-y-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="eyebrow text-brass-bright">{portfolio.eyebrow}</p>
              <h2 className="d-section mt-6 text-snow">{portfolio.title}</h2>
            </div>
            <p className="lead text-snow/65 md:col-span-5 md:pb-1.5">{portfolio.intro}</p>
          </div>
        </Reveal>

        {/* Real sold transactions in an asymmetric editorial grid: two wide/tall pairs
            over a full-bleed band (spans wide,tall,wide,tall,full), descending by price.
            Each caption is address + city/state · price · specs, marked Sold. Represented
            side is NOT published per listing, so it is never claimed (dossier rule). */}
        <StaggerGroup className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:mt-20 md:grid-cols-12">
          {portfolio.items.map((it, i) => {
            const col = it.span === "full" ? "md:col-span-12" : it.span === "wide" ? "md:col-span-8" : "md:col-span-4";
            const aspect = it.span === "full" ? "aspect-[16/10] md:aspect-[21/9]" : it.span === "wide" ? "aspect-[16/10]" : "aspect-[4/5]";
            // "tall" frames put a LANDSCAPE listing photo into a 4/5 portrait window, so a
            // default centre object-cover crops to the middle of the shot — which on these
            // driveway-forward listing photos is the garage door, not the house. Anchor the
            // crop above centre so the building fills the frame (§7.4 "work as art").
            const objPos = it.span === "tall" ? "object-[50%_30%]" : "";
            return (
              <StaggerItem key={i} className={col}>
                <figure className="group">
                  <div className="overflow-hidden bg-ink-2">
                    <img
                      src={it.img}
                      alt={it.alt}
                      width={it.span === "tall" ? 900 : 1280}
                      height={it.span === "tall" ? 1125 : 800}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${aspect} ${objPos}`}
                    />
                  </div>
                  <figcaption className="mt-5 border-t border-[color:var(--line-snow)] pt-4">
                    {/* Cap the caption row on the FULL-width item: justify-between across a
                        1128px band flung "Sold" ~1100px from the address and read as a bug
                        rather than a decision. The tag belongs beside its address. */}
                    <div
                      className={`flex items-baseline justify-between gap-4 ${
                        it.span === "full" ? "md:max-w-[42rem]" : ""
                      }`}
                    >
                      <h3 className="font-display text-[1.4rem] leading-tight text-snow" style={{ fontWeight: 440 }}>
                        {it.area}
                      </h3>
                      <span className="eyebrow whitespace-nowrap text-brass-bright">Sold</span>
                    </div>
                    <div className="mt-2 text-sm tracking-wide text-snow/55">{it.meta}</div>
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
