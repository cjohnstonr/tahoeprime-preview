import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { hero } from "../content";
import { ArrowRight, ArrowDown } from "../lib/icons";

const EASE = [0.16, 1, 0.3, 1] as const;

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
      {/* Layer 1 — poster (LCP): paints instantly, preloaded in index.html */}
      <img
        src="/media/hero-poster.jpg"
        alt="Glassy turquoise Lake Tahoe at first light, paddleboarders gliding past a granite boulder beneath snow-capped peaks."
        width={1600}
        height={900}
        decoding="async"
        // LCP priority is set via the <link rel="preload" fetchpriority="high"> in index.html
        className="absolute inset-0 h-full w-full object-cover"
      />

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

      {/* Layer 3 — scrims (bottom-weighted, <=40%) for text legibility */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/35 to-transparent md:to-transparent" />

      {/* Layer 4 — content, anchored bottom-left (editorial) */}
      <div className="relative flex min-h-[100svh] flex-col justify-end pb-[clamp(3.5rem,9vh,6rem)] pt-28">
        <div className="container-tp text-snow">
          <motion.p className="eyebrow text-brass-bright" animate={line(0)}>
            {hero.eyebrow}
          </motion.p>
          <motion.h1 className="d-hero mt-6 max-w-[15ch] text-snow" animate={line(1)}>
            {hero.headline}
          </motion.h1>
          <motion.p className="lead mt-7 max-w-[46ch] text-snow/80" animate={line(2)}>
            {hero.support}
          </motion.p>
          <motion.div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" animate={line(3)}>
            <a
              href={hero.ctaPrimary.href}
              className="group inline-flex items-center gap-2.5 rounded-full border border-snow/45 bg-snow/5 px-7 py-3.5 text-[0.9rem] tracking-wide text-snow backdrop-blur-sm transition-colors duration-300 hover:bg-snow hover:text-ink"
            >
              {hero.ctaPrimary.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href={hero.ctaSecondary.href} className="link-underline text-[0.9rem] tracking-wide text-snow/85 hover:text-snow">
              {hero.ctaSecondary.label}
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
