import { channel, site } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";
import { Play, YouTube, ArrowRight } from "../lib/icons";
import { noWidow } from "../lib/text";

// Tail pacing (reviewer round-6 item 1): the section BACKGROUND is light (--snow,
// distinct from How's --shore) so the page does not close on three ink sections in
// a row — but its two episode covers are LARGE, ink-framed, heavily-scrimmed dark
// cards that carry the section's visual mass. Net read: a light band with dark
// anchors that steps DOWN into the ink Contact closer — neither "two identical
// lights" (How→Channel) nor "three darks" (Channel→Contact→Footer). The covers keep
// the round-5 episode treatment (brand eyebrow + title). Titles are now verbatim from
// her channel and each card links to its real watch URL (no fabricated counts/dates).
export default function Channel() {
  return (
    <section className="section-pad bg-snow text-granite">
      <div className="container-tp">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-alpine">{channel.eyebrow}</p>
            <h2 className="d-section mt-6 text-ink">{channel.title}</h2>
            <p className="lead mt-6 max-w-[46ch] text-granite-soft">{channel.intro}</p>
          </Reveal>
          <Reveal className="md:col-span-5 md:flex md:flex-col md:items-end">
            <a
              href={channel.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-[color:var(--line-ink)] px-6 py-3.5 text-[0.9rem] tracking-wide text-ink transition-colors duration-300 hover:border-brass hover:text-brass"
            >
              <YouTube className="h-5 w-5" />
              {channel.ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <span className="mt-3 hidden text-sm tracking-wide text-granite-soft md:block">{channel.handle}</span>
          </Reveal>
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 md:mt-16 md:gap-9">
          {channel.videos.map((v) => (
            <StaggerItem key={v.title}>
              <a
                href={v.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${v.title} — watch on YouTube (@tahoeprime)`}
                className="group block"
              >
                {/* Large dark card: ink ring + drop shadow frame it on the light bg,
                    and a full-card scrim (not just the bottom) so the interior stills
                    read as dark visual mass and the title stays legible over them. */}
                <div className="relative aspect-[3/2] overflow-hidden bg-ink ring-1 ring-ink/15 shadow-[0_28px_70px_-34px_rgba(11,29,38,0.6)]">
                  <img
                    src={v.img}
                    alt={v.alt}
                    width={1280}
                    height={853}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/25" />
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-[40%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-snow/60 bg-ink/35 text-snow backdrop-blur-sm transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-ink"
                  >
                    <Play className="ml-0.5 h-6 w-6" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <p className="eyebrow text-brass-bright">{site.brand}</p>
                    {/* balance evens the rag and noWidow binds the final two words, so a long
                        verbatim episode title can't strand one word on its own row at 390px
                        (§11 Gate 8 is judged at BOTH breakpoints). The aria-label above uses the
                        RAW v.title, so assistive tech still gets the plain verbatim string. */}
                    <h3
                      className="mt-2 max-w-[26ch] font-display text-[1.34rem] leading-tight text-snow [text-wrap:balance] md:text-[1.45rem]"
                      style={{ fontWeight: 470 }}
                    >
                      {noWidow(v.title)}
                    </h3>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="eyebrow whitespace-nowrap text-granite-soft">Tahoe market intelligence</span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.82rem] tracking-wide text-ink transition-colors group-hover:text-brass">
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
