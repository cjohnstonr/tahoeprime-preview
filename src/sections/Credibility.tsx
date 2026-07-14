import { stats, statsNote } from "../content";
import { Reveal, StaggerGroup, StaggerItem, CountUp } from "../lib/motion";

export default function Credibility() {
  return (
    <section className="section-pad bg-ink text-snow">
      <div className="container-tp">
        {/* Note reads as a deck under the title, tied in by a brass hairline —
            round-4 item 6 (previously floated disconnected at top-right). */}
        <Reveal>
          <div className="max-w-[46ch]">
            <p className="eyebrow text-brass-bright">Track Record</p>
            <h2 className="d-section mt-5 max-w-[16ch] text-snow">Proof before persuasion.</h2>
            <div className="rule-brass mt-7" />
            <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-snow/55">
              {statsNote}
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 md:mt-20 md:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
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
    </section>
  );
}
