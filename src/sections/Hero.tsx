import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { hero } from "../content";
import { ArrowRight, ArrowDown } from "../lib/icons";

const EASE = [0.16, 1, 0.3, 1] as const;
// Legibility halo so display text (incl. the small brass eyebrow) holds AA where
// it crosses the bright mid-water / horizon band, without a scrim heavier than
// §4's 40% ceiling. Three ranges: crisp near shadow for small type, a mid halo,
// and the soft far glow (reviewer round-4 item 2 — eyebrow faint over light sky).
const HERO_SHADOW =
  "0 1px 2px rgba(11,29,38,0.62), 0 1px 12px rgba(11,29,38,0.55), 0 2px 44px rgba(11,29,38,0.55)";

export default function Hero() {
  const reduce = useReducedMotion();
  const [videoOn, setVideoOn] = useState(false);
  const [ready, setReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setReady(true); // trigger the entrance after mount/first paint
    const v = videoRef.current;
    if (v && v.readyState >= 3) setVideoOn(true);
  }, []);

  const line = (i: number) =>
    reduce
      ? { opacity: 1, y: 0 }
      : { opacity: ready ? 1 : 0, y: ready ? 0 : 20, transition: { duration: 0.7, ease: EASE, delay: 0.15 + i * 0.11 } };

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
      {/* Layer 1 — poster (LCP): paints instantly, preloaded in index.html. A phone
          gets a sharp PORTRAIT crop from the 1920 master (it only upscales ~1.6x on a
          tall 390px viewport, vs ~1.9x for the landscape poster) — reviewer item 3. */}
      <picture>
        <source media="(max-width: 767px)" srcSet="/media/hero-poster-mobile.jpg" />
        <img
          src="/media/hero-poster.jpg"
          alt="Glassy turquoise Lake Tahoe at first light, paddleboarders gliding past a granite boulder beneath snow-capped peaks."
          width={1600}
          height={900}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Layer 2 — ambient video, fades in over the poster once ready */}
      <motion.video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
          videoOn ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/media/hero-poster.jpg"
        aria-hidden="true"
        onLoadedData={() => setVideoOn(true)}
        initial={{ scale: 1 }}
        animate={reduce ? { scale: 1 } : { scale: 1.05 }}
        transition={{ duration: 8, ease: "easeOut" }}
      >
        <source src="/media/hero-720.mp4" media="(max-width: 767px)" type="video/mp4" />
        <source src="/media/hero-1080.mp4" type="video/mp4" />
      </motion.video>

      {/* Layer 3 — scrims (each peaks at 40% per §4): a bottom wash that stays dense
          through the bottom ~30% (the whole text block, eyebrow included) then clears
          the sky, plus a diagonal bottom-left focus. Redistributed in round-4 so the
          eyebrow no longer floats faint over the bright horizon at 1440x900 (item 2). */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,29,38,0.40)_0%,rgba(11,29,38,0.31)_30%,rgba(11,29,38,0.06)_58%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top_right,rgba(11,29,38,0.40),rgba(11,29,38,0.12)_46%,transparent_72%)]"
      />

      {/* Layer 4 — content, anchored bottom-left (editorial) */}
      <div className="relative flex min-h-[100svh] flex-col justify-end pb-[clamp(3.5rem,9vh,6rem)] pt-28">
        <div className="container-tp text-snow">
          <motion.p className="eyebrow text-brass-bright" style={{ textShadow: HERO_SHADOW }} animate={line(0)}>
            {hero.eyebrow}
          </motion.p>
          <motion.h1 className="d-hero mt-6 max-w-[15ch] text-snow" style={{ textShadow: HERO_SHADOW }} animate={line(1)}>
            {hero.headline}
          </motion.h1>
          <motion.p className="lead mt-7 max-w-[44ch] text-snow/90" style={{ textShadow: HERO_SHADOW }} animate={line(2)}>
            {hero.support}
          </motion.p>
          {/* §7.1 — one quiet CTA */}
          <motion.div className="mt-9" animate={line(3)}>
            <a
              href={hero.ctaPrimary.href}
              className="group inline-flex items-center gap-2.5 rounded-full border border-snow/50 bg-snow/5 px-7 py-3.5 text-[0.9rem] tracking-wide text-snow backdrop-blur-sm transition-colors duration-300 hover:bg-snow hover:text-ink"
            >
              {hero.ctaPrimary.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* subtle scroll cue (desktop) */}
      <div aria-hidden className="pointer-events-none absolute bottom-8 right-8 hidden items-center gap-2 text-snow/55 lg:flex">
        <span className="eyebrow text-[0.62rem]">Scroll</span>
        <motion.span
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </div>
    </section>
  );
}
