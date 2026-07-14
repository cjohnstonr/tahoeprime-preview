import { footer, nav, site, socials } from "../content";
import { Peak, EqualHousing, socialIcon } from "../lib/icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-snow">
      <div className="container-tp border-t border-[color:var(--line-snow)] py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Wordmark + colophon */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <Peak className="h-6 w-6 text-brass" />
              <span className="font-display text-[1.2rem]" style={{ fontWeight: 460 }}>
                {footer.wordmark}
              </span>
            </div>
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-snow/55">{footer.colophon}</p>
            {/* 44x44 tap targets; glyphs at 1.4rem/snow-70 to match the Contact row — these
                thin monoline marks read faint and undersized on the phone at 1.25rem/snow-55. */}
            <div className="mt-6 -mx-3 flex items-center text-snow/70">
              {socials.map((s) => {
                const Icon = socialIcon[s.label as keyof typeof socialIcon];
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="inline-flex h-11 w-11 items-center justify-center hover:text-brass-bright transition-colors">
                    <Icon className="h-[1.4rem] w-[1.4rem]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-snow/55">Explore</p>
            {/* Each link is its OWN 44px tap target (min-h-44 + inline-flex), not a 14px text
                node leaned on by space-y: that pitched the rows at ~38px and failed §11 Gate 4's
                >=44px rule — while the social icons directly above sat on a deliberate 44px grid.
                w-fit keeps the underline hugging the glyphs, not the full column. */}
            <ul className="mt-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="link-underline inline-flex min-h-[44px] w-fit items-center text-sm text-snow/75 hover:text-snow"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Compliance — license lines reproduced VERBATIM from her live-site footer.
              Rendered as whole strings (not a dt/dd split) so the exact pipe-delimited
              regulatory disclosure survives intact; see content.ts footer + dossier. */}
          <div className="md:col-span-4">
            <p className="eyebrow text-snow/55">Brokerage &amp; Licensing</p>
            <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-snow/70">
              <p className="tabular-nums">{footer.agentLicense}</p>
              <p className="tabular-nums">{footer.brokerageLicense}</p>
              <p className="text-snow/55">{footer.office}</p>
            </div>
            <div className="mt-6 flex items-center gap-3 text-snow/55">
              <EqualHousing className="h-7 w-7 shrink-0 text-snow/70" />
              <span className="text-xs leading-tight">Equal Housing Opportunity</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[color:var(--line-snow)] pt-7 text-xs text-snow/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {footer.wordmark} · {site.agent}, REALTOR<span className="align-super text-[0.7em]">®</span>
          </p>
          <p>Licensed in California &amp; Nevada.</p>
        </div>
      </div>
    </footer>
  );
}
