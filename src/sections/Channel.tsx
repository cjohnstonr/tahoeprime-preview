import { channel, site } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";
import { Play, YouTube, ArrowRight } from "../lib/icons";

// Dark market-intelligence band (reviewer round-5 item 4): channel on --ink fixes
// the approach(light)→channel(light) back-to-back run and reads more cinematic. The
// thumbnails are styled as produced episode covers (item 6) — a brand eyebrow + the
// evocative title set over a scrim, tokens only, no fabricated view counts / dates /
// episode numbers (the titles remain non-factual until real video IDs land, per
// CONTENT_TODO). Facade-load: thumbnail links out to @tahoeprime.
export default function Channel() {
  return (
    <section className="section-pad bg-ink text-snow">
      <div className="container-tp">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-brass-bright">{channel.eyebrow}</p>
            <h2 className="d-section mt-6 text-snow">{channel.title}</h2>
            <p className="lead mt-6 max-w-[46ch] text-snow/65">{channel.intro}</p>
          </Reveal>
          <Reveal className="md:col-span-5 md:flex md:flex-col md:items-end">
            <a
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-[color:var(--line-snow)] px-6 py-3.5 text-[0.9rem] tracking-wide text-snow transition-colors duration-300 hover:border-brass hover:text-brass-bright"
            >
              <YouTube className="h-5 w-5" />
              {channel.ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <span className="mt-3 hidden text-sm tracking-wide text-snow/55 md:block">{channel.handle}</span>
          </Reveal>
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 md:gap-8">
          {channel.videos.map((v) => (
            <StaggerItem key={v.title}>
              <a
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${v.title} — watch on YouTube (@tahoeprime)`}
                className="group block"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={v.img}
                    alt={v.alt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  {/* Bottom-heavy scrim so the overlaid title holds on any frame,
                      incl. the high-key ski aerial (item 6). */}
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-[42%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-snow/60 bg-ink/35 text-snow backdrop-blur-sm transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-ink"
                  >
                    <Play className="ml-0.5 h-5 w-5" />
                  </span>
                  {/* Episode-cover title treatment (item 6) */}
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <p className="eyebrow text-brass-bright">{site.brand}</p>
                    <h3 className="mt-2 max-w-[24ch] font-display text-[1.3rem] leading-tight text-snow" style={{ fontWeight: 470 }}>
                      {v.title}
                    </h3>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="eyebrow whitespace-nowrap text-snow/45">Tahoe market intelligence</span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.82rem] tracking-wide text-snow/75 transition-colors group-hover:text-brass-bright">
                    Watch on YouTube
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
