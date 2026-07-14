import { useRef, useState, type FormEvent } from "react";
import { contact, site } from "../content";
import { Reveal } from "../lib/motion";
import { Phone, Mail, ArrowRight } from "../lib/icons";
import { noWidow } from "../lib/text";

// Static-friendly submit: composes a mailto to site.email, which is her REAL published inbox
// (jovanah@tahoeprime.com, per research/verified_facts.md) — not a placeholder, do not "fix" it.
// Submitting therefore opens the visitor's mail client; to collect server-side instead, point
// onSubmit at a Formspree endpoint (CONTENT_TODO.md item C). No secrets, no third-party JS.
export default function Contact() {
  const [sent, setSent] = useState(false);
  const sendingRef = useRef(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return; // synchronous double-fire guard (Rule 16)
    sendingRef.current = true;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const from = String(fd.get("email") || "");
    const message = String(fd.get("message") || "");
    const subject = encodeURIComponent(`Tahoe Prime — a note from ${name || "your site"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${from}`);
    // Brace-strip is vestigial from the placeholder era (tokens rendered as "{{ EMAIL }}");
    // site.email is a real address now, so this is a no-op kept only as a cheap guard.
    const to = site.email.replace(/[{}]/g, "").trim();
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => (sendingRef.current = false), 1200);
  };

  // placeholder-snow/45 (~4.29:1 on ink) keeps the hint clearly secondary to entered
  // text while staying legible — /30 (~2.8:1) fell under the 3:1 practical floor for
  // placeholder text. (Empty-input placeholders aren't graded by axe, so this is a real-
  // user legibility fix, not a Lighthouse-score fix.)
  const inputCls =
    "w-full border-b border-snow/25 bg-transparent py-3 text-snow placeholder-snow/45 outline-none transition-colors focus:border-brass";

  return (
    <section id="contact" className="section-pad scroll-mt-24 bg-ink text-snow">
      <div className="container-tp">
        {/* Tighter mobile gap (was gap-14) so the invitation block and the form read as
            one continuous correspondence rather than two separated cards; desktop keeps
            the wide two-column gap-20. */}
        <div className="grid gap-10 md:grid-cols-2 md:gap-20">
          {/* Invitation */}
          <Reveal>
            <p className="eyebrow text-brass-bright">{contact.eyebrow}</p>
            <h2 className="d-section mt-6 max-w-[18ch] text-snow [text-wrap:balance]">{noWidow(contact.title)}</h2>
            <p className="lead mt-7 max-w-[42ch] text-snow/70">{contact.support}</p>

            {/* min-h-44 + w-fit: these are the two most important links on the page (the whole
                section is a concierge invitation) and they measured 28px tall — under §11 Gate
                4's >=44px tap target. w-fit keeps the hit area on the text, not the column. */}
            <div className="mt-11 space-y-2">
              <a href={site.phoneHref} className="group flex min-h-[44px] w-fit items-center gap-4 text-lg text-snow hover:text-brass-bright transition-colors">
                <Phone className="h-5 w-5 text-brass" />
                <span className="tabular-nums tracking-wide">{site.phone}</span>
              </a>
              <a href={`mailto:${site.email.replace(/[{}]/g, "").trim()}`} className="group flex min-h-[44px] w-fit items-center gap-4 text-lg text-snow hover:text-brass-bright transition-colors">
                <Mail className="h-5 w-5 text-brass" />
                <span className="tracking-wide">{site.email}</span>
              </a>
            </div>

            {/* The social row lives ONCE, in the footer — it used to render here too, so the
                same four marks appeared twice inside ~470px of the closing sequence. The closer
                should end on the invitation (phone + email), not on a second icon rack. */}
          </Reveal>

          {/* Correspondence form */}
          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="flex flex-col gap-7 md:pt-2">
              <div>
                <label htmlFor="name" className="eyebrow text-snow/50">Name</label>
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={`${inputCls} mt-3`} />
              </div>
              <div>
                <label htmlFor="email" className="eyebrow text-snow/50">Email or phone</label>
                <input id="email" name="email" type="text" required autoComplete="email" placeholder="How to reach you" className={`${inputCls} mt-3`} />
              </div>
              <div>
                <label htmlFor="message" className="eyebrow text-snow/50">Message</label>
                <textarea id="message" name="message" rows={4} placeholder={contact.formNote} className={`${inputCls} mt-3 resize-none`} />
              </div>

              <div className="mt-2 flex items-center gap-5">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-snow px-7 py-3.5 text-[0.9rem] tracking-wide text-ink transition-colors duration-300 hover:bg-brass-bright"
                >
                  Send a note
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                {sent && (
                  <span className="text-sm text-snow/70" role="status">
                    Thank you — your note is ready to send.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
