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
            {/* 44x44 tap targets (reviewer item 8) */}
            <div className="mt-6 -mx-3 flex items-center text-snow/55">
              {socials.map((s) => {
                const Icon = socialIcon[s.label as keyof typeof socialIcon];
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="inline-flex h-11 w-11 items-center justify-center hover:text-brass-bright transition-colors">
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-snow/40">Explore</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline text-sm text-snow/75 hover:text-snow">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Compliance */}
          <div className="md:col-span-4">
            <p className="eyebrow text-snow/40">Brokerage &amp; Licensing</p>
            <dl className="mt-5 space-y-2.5 text-sm text-snow/70">
              <div className="flex justify-between gap-4">
                <dt className="text-snow/45">Brokerage</dt>
                <dd className="text-right">{footer.brokerage}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-snow/45">California</dt>
                <dd className="text-right tabular-nums">{footer.caDre}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-snow/45">Nevada</dt>
                <dd className="text-right tabular-nums">{footer.nvLicense}</dd>
              </div>
            </dl>
            <div className="mt-6 flex items-center gap-3 text-snow/55">
              <EqualHousing className="h-7 w-7 shrink-0 text-snow/70" />
              <span className="text-xs leading-tight">Equal Housing Opportunity</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[color:var(--line-snow)] pt-7 text-xs text-snow/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {footer.wordmark} · {site.agent}, REALTOR<span className="align-super text-[0.7em]">®</span>
          </p>
          <p>Licensed in California &amp; Nevada.</p>
        </div>
      </div>
    </footer>
  );
}
