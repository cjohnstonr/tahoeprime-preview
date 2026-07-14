import { channel } from "../content";
import { Reveal } from "../lib/motion";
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

        <Reveal>
          <a
            href={channel.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${channel.feature.title} — watch on YouTube (@tahoeprime)`}
            className="group mt-12 block md:mt-16"
          >
            <div className="relative overflow-hidden">
              <img
                src={channel.feature.img}
                alt={channel.feature.alt}
                width={1280}
                height={720}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] md:aspect-[21/9]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-snow/60 bg-ink/35 text-snow backdrop-blur-sm transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-ink"
              >
                <Play className="ml-0.5 h-6 w-6" />
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                <p className="font-display text-[1.25rem] leading-tight text-snow md:text-[1.5rem]" style={{ fontWeight: 440 }}>
                  {channel.feature.title}
                </p>
                <span className="eyebrow whitespace-nowrap text-snow/70">{channel.handle}</span>
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
