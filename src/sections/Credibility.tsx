import { stats, statsNote } from "../content";
import { Reveal, StaggerGroup, StaggerItem, CountUp } from "../lib/motion";

export default function Credibility() {
  return (
    <section className="section-pad bg-ink text-snow">
      <div className="container-tp">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-brass-bright">Track Record</p>
              <h2 className="d-section mt-5 max-w-[16ch] text-snow">Proof before persuasion.</h2>
            </div>
            <p className="max-w-[30ch] text-sm leading-relaxed text-snow/55 md:text-right">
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
