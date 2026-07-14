import { stats, statsNote } from "../content";
import { Reveal, StaggerGroup, StaggerItem, CountUp } from "../lib/motion";

export default function Credibility() {
  return (
    <section className="section-pad bg-ink text-snow">
      {/* Narrative left, numbers right as a 2x2 with the right column dropped off-axis
          (§4 "numbers set off-axis"). Fills the formerly-empty upper-right quadrant and
          lifts the figures out of the bottom-weighted row — reviewer round-6 item 5. The
          note stays a deck under the title, tied in by the brass hairline (round-4). */}
      <div className="container-tp">
        {/* items-stretch + the narrative column centering vertically closes the empty
            lower-left field the off-axis stat grid used to leave: the eyebrow/title/rule/
            note cluster sits centered against the taller staggered numbers rather than
            clinging to the top (desktop only; mobile stacks normally). */}
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-12 md:items-stretch">
          <Reveal className="md:col-span-4 md:flex md:h-full md:flex-col md:justify-center">
            <p className="eyebrow text-brass-bright">Track Record</p>
            <h2 className="d-section mt-5 max-w-[14ch] text-snow">Proof before persuasion.</h2>
            <div className="rule-brass mt-7" />
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-snow/55">
              {statsNote}
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-2 gap-x-10 gap-y-14 md:col-span-7 md:col-start-6">
            {stats.map((s, i) => (
              <StaggerItem key={s.label} className={i % 2 === 1 ? "md:mt-16" : ""}>
                <div className="rule-brass mb-6" />
                <div className="d-stat flex items-baseline text-snow">
                  <CountUp value={s.value} />
                  {s.suffix && <span className="ml-0.5 text-brass-bright" style={{ fontSize: "0.42em" }}>{s.suffix}</span>}
                </div>
                <div className="eyebrow mt-5 text-snow/55">{s.label}</div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
