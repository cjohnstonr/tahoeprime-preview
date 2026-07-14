import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { hero } from "../content";
import { ArrowRight, ArrowDown } from "../lib/icons";
import { noWidow } from "../lib/text";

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
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setReady(true); // trigger the entrance after mount/first paint
    // Mount the ambient video only AFTER the LCP window (perf round-7). A full-viewport
    // <video> is a replaced element that geometrically occludes the static poster behind
    // it — while present it excludes the poster as the LCP candidate and pushes LCP onto
    // the slow React-rendered H1 (~3.6s). Deferring the mount lets the persistent poster
    // settle as the LCP (~FCP); the video then fades in over it, same as before, and since
    // it is the same viewport size it never resets the already-recorded LCP.
    const t = setTimeout(() => setShowVideo(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const line = (i: number) =>
    reduce
      ? { opacity: 1, y: 0 }
      : { opacity: ready ? 1 : 0, y: ready ? 0 : 20, transition: { duration: 0.7, ease: EASE, delay: 0.15 + i * 0.11 } };

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Layer 1 — poster (LCP) lives as a PERSISTENT static element in index.html,
          BEHIND #root (-z-10), not here: an in-React poster gets re-created at JS-mount
          and resets LCP to ~3.6s (perf round-7). This section is transparent (no bg, no
          poster) so that static poster shows through until the video fades in; at rest the
          opaque video covers it, so the frame is pixel-identical to before. SYNC WARNING:
          the index.html poster <picture> must stay in the video's framing family. */}

      {/* Layer 2 — ambient video, mounted after the LCP window, then fades in over the
          poster once ready (see showVideo note above). */}
      {showVideo && (
        <motion.video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
            videoOn ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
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
      )}

      {/* Layer 3 — scrims. Two jobs, split so the water stays bright:
          (A) a full-bleed bottom wash capped at 40% (§4) that keeps the overall image
              luminous — it only lifts the very bottom.
          (B) a FOCUSED text-column scrim over the left ~66% (feathered on its right
              edge so the right-hand water vista is untouched), dense enough that the
              white eyebrow clears 4.5:1 against the bright snowcap horizon it crosses
              at 1440x900. The eyebrow rides high in a tall content block, so a bottom-
              third wash can't reach it — this column reaches it without muddying the
              whole frame (reviewer round-5 item 1, verified by measure_eyebrow_contrast). */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,29,38,0.36)_0%,rgba(11,29,38,0.12)_42%,transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(66%_90%_at_15%_50%,rgba(11,29,38,0.88)_0%,rgba(11,29,38,0.58)_36%,rgba(11,29,38,0.16)_60%,transparent_78%)]"
      />

      {/* Layer 4 — content, anchored bottom-left (editorial) */}
      <div className="relative flex min-h-[100svh] flex-col justify-end pb-[clamp(3.5rem,9vh,6rem)] pt-28">
        <div className="container-tp text-snow">
          {/* Snow at BOTH breakpoints. Eyebrow colour follows its GROUND (see index.css):
              brass-bright on ink, alpine on shore/snow, snow over PHOTOGRAPHY. Brass cannot
              reach 4.5:1 over this bright horizon without a scrim past §4's 40% ceiling, so
              photography gets snow. It used to be brass at 390 and snow at 1440 — the same
              element rendering two colours by breakpoint. Do not reintroduce that split. */}
          <motion.p className="eyebrow w-fit text-snow" style={{ textShadow: HERO_SHADOW }} animate={line(0)}>
            {hero.eyebrow}
          </motion.p>
          <motion.h1 className="d-hero mt-6 max-w-[15ch] text-snow" style={{ textShadow: HERO_SHADOW }} animate={line(1)}>
            {noWidow(hero.headline)}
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
