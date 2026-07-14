/**
 * Motion primitives (constitution §5). Transform + opacity only. Every in-view
 * move fires ONCE. Full prefers-reduced-motion support: entrances become instant,
 * count-ups render their final value, nothing re-animates on scroll-past.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, animate } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEWPORT = { once: true, amount: 0.2, margin: "0px 0px -8% 0px" } as const;

/** Single element: opacity 0→1 + translateY, once at ~20% in view. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={reduce ? { duration: 0 } : { duration: 0.62, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Container that staggers its <StaggerItem> children (max ~6). */
export function StaggerGroup({
  children,
  className,
  stagger = 0.075,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: 0.04 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 1 } : { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Count-up for the credibility strip. Parses a leading integer out of the value
 * and counts to it once on reveal; if the value carries no number (e.g. the
 * non-numeric "CA · NV" positioning stat), it simply renders the value as-is.
 * Numeric stats ("100+", "$100M+") animate on reveal.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const [display, setDisplay] = useState(() => {
    if (!match) return value;
    return reduce ? value : `${match[1]}0${match[3]}`;
  });

  // Re-parse inside the effect and depend on the STABLE `value` string, not the
  // `match` array. `value.match()` returns a fresh array reference every render, so
  // depending on `match` made each onUpdate→setDisplay re-render re-run this effect,
  // stopping and restarting animate(0, target) from zero every frame — the number
  // never climbed. Latent until round 8: rounds 4-7 used non-numeric tokens (match
  // === null, effect early-returned), so the numeric path first ran with real stats.
  useEffect(() => {
    if (reduce || !inView) return;
    const m = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
    if (!m) return;
    const prefix = m[1];
    const target = parseInt(m[2].replace(/,/g, ""), 10);
    const suffix = m[3];
    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${prefix}${Math.round(v).toLocaleString()}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
