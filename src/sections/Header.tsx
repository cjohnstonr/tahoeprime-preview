import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, site } from "../content";
import { Peak, Phone, Menu, Close, socialIcon } from "../lib/icons";
import { socials } from "../content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > window.innerHeight * 0.78));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink border-b border-[color:var(--line-snow)]" : "bg-transparent"
      }`}
    >
      {/* legibility scrim over the bright hero when transparent */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink/45 to-transparent transition-opacity duration-300 ${
          scrolled ? "opacity-0" : "opacity-100"
        }`}
      />
      <div className="container-tp relative flex items-center justify-between py-4 md:py-5 text-snow">
        {/* min-h-44: the wordmark is a real link (home) and measured 24px tall — under §11
            Gate 4's >=44px tap target. w-fit keeps the hit area on the mark, not the bar. */}
        <a href="#top" className="group flex min-h-[44px] w-fit items-center gap-2.5" aria-label={`${site.brand} — home`}>
          <Peak className="h-6 w-6 text-brass" />
          <span className="font-display text-[1.15rem] leading-none tracking-tight" style={{ fontWeight: 460 }}>
            Tahoe&nbsp;Prime
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-9">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="link-underline text-[0.82rem] tracking-wide text-snow/85 hover:text-snow transition-colors"
            >
              {n.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 rounded-full border border-[color:var(--hairline-strong)] px-4 py-2 text-[0.8rem] tracking-wide text-snow hover:border-brass hover:text-brass-bright transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="tabular-nums">{site.phone}</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="md:hidden -mr-1 inline-flex h-11 w-11 items-center justify-center text-snow"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-50 bg-ink text-snow md:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container-tp flex items-center justify-between py-4">
              <span className="flex items-center gap-2.5">
                <Peak className="h-6 w-6 text-brass" />
                <span className="font-display text-[1.15rem]" style={{ fontWeight: 460 }}>
                  Tahoe&nbsp;Prime
                </span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="-mr-1 inline-flex h-11 w-11 items-center justify-center"
                aria-label="Close menu"
              >
                <Close className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile" className="container-tp mt-6 flex flex-col">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="d-section border-b border-[color:var(--line-snow)] py-5 text-snow"
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.06 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>

            <div className="container-tp mt-8 flex flex-col gap-5">
              <a href={site.phoneHref} className="flex items-center gap-3 text-lg text-brass-bright">
                <Phone className="h-5 w-5" />
                <span className="tabular-nums">{site.phone}</span>
              </a>
              <div className="flex items-center gap-5 text-snow/70">
                {socials.map((s) => {
                  const Icon = socialIcon[s.label as keyof typeof socialIcon];
                  return (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="hover:text-brass-bright transition-colors">
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
