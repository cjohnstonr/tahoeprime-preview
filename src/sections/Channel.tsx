import { channel } from "../content";
import { Reveal, StaggerGroup, StaggerItem } from "../lib/motion";
import { Play, YouTube, ArrowRight } from "../lib/icons";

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

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 md:grid-cols-3">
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
                    width={800}
                    height={450}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-snow/60 bg-ink/35 text-snow backdrop-blur-sm transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-ink"
                  >
                    <Play className="ml-0.5 h-5 w-5" />
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[color:var(--line-ink)] pt-4">
                  <h3 className="font-display text-[1.15rem] leading-tight text-ink" style={{ fontWeight: 440 }}>
                    {v.title}
                  </h3>
                  <span className="eyebrow whitespace-nowrap text-granite-soft">YouTube</span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
