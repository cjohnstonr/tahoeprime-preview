import { approach } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";

export default function Approach() {
  return (
    <section id="approach" className="section-pad scroll-mt-24 bg-shore text-granite">
      <div className="container-tp">
        <Reveal>
          <p className="eyebrow text-alpine">{approach.eyebrow}</p>
          <h2 className="d-section mt-6 max-w-[18ch] text-ink">{approach.title}</h2>
        </Reveal>

        <div className="mt-14 grid gap-x-16 gap-y-16 md:mt-20 md:grid-cols-2">
          {approach.tracks.map((track, ti) => (
            <div
              key={track.side}
              // Second track: a horizontal hairline + top space separates the two
              // tracks on the phone (where they stack); on desktop that becomes the
              // vertical rule between the side-by-side columns. Makes the "two tracks,
              // one standard" parallel unmistakable at both breakpoints.
              className={
                ti === 1
                  ? "border-t border-[color:var(--line-ink)] pt-14 md:border-t-0 md:pt-0 md:border-l md:pl-16"
                  : ""
              }
            >
              <Reveal>
                <p className="font-display text-2xl text-ink" style={{ fontWeight: 430 }}>
                  {track.side}
                </p>
                <p className="mt-2 text-granite-soft">{track.lead}</p>
              </Reveal>

              <StaggerGroup className="mt-10 space-y-9">
                {track.steps.map((s, i) => (
                  <StaggerItem key={s.k}>
                    <div className="flex gap-6 border-t border-[color:var(--line-ink)] pt-6">
                      <span className="d-sig mt-1 shrink-0 text-2xl leading-none text-brass-deep" style={{ fontStyle: "normal" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-xl text-ink" style={{ fontWeight: 450 }}>
                          {s.k}
                        </h3>
                        <p className="mt-2 leading-relaxed text-granite">{s.v}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
