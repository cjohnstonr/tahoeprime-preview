import { stats, statsNote } from "../content";
import { Reveal, StaggerGroup, StaggerItem, CountUp } from "../lib/motion";

export default function Credibility() {
  return (
    <section className="section-pad bg-ink text-snow">
      <div className="container-tp">
        {/* Full-width two-column header (title left, note right at baseline) — the same
            treatment as Portfolio/Place, so the section headers read as one system — then the
            four figures as ONE full-width row beneath a brass rule.
            WHY not the old narrative-beside-a-2x2: parking a narrow text column next to a 2x2
            block left the lower-left of a 1440 band empty and made the numbers read as
            "placed" rather than composed. A single row across the canvas gives the eye a
            baseline to travel, and §4's "numbers set off-axis" is carried by dropping the
            alternate columns instead of an arbitrary stagger inside a 2x2. Mobile keeps 2x2. */}
        <Reveal>
          <div className="grid gap-x-12 gap-y-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="eyebrow text-brass-bright">Track Record</p>
              <h2 className="d-section mt-5 max-w-[14ch] text-snow">Proof before persuasion.</h2>
            </div>
            <p className="max-w-[44ch] text-sm leading-relaxed text-snow/55 md:col-span-5 md:col-start-8 md:pb-1.5">
              {statsNote}
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-x-8 gap-y-14 md:mt-20 md:grid-cols-4 md:gap-x-10">
          {stats.map((s, i) => (
            // Alternate columns drop to sit off-axis (§4). On mobile the same rule staggers
            // the right-hand column of the 2x2 so the phone gets the editorial break too.
            <StaggerItem key={s.label} className={i % 2 === 1 ? "mt-10 md:mt-0 md:pt-16" : ""}>
              <div className="rule-brass mb-6" />
              <div className="d-stat flex items-baseline text-snow">
                <CountUp value={s.value} />
                {s.suffix && (
                  <span className="ml-0.5 text-brass-bright" style={{ fontSize: "0.42em" }}>
                    {s.suffix}
                  </span>
                )}
              </div>
              {/* leading-[1.45]: .eyebrow sets line-height 1, which is right for a single
                  line but fuses a WRAPPED label into one block — "YEARS IN THE TAHOE /
                  MARKET" and "TWO STATES, ONE / LAKE" both wrap at 390, and §4 calls the
                  eyebrow "the luxury signature". Only the wrapping labels need the leading. */}
              <div className="eyebrow mt-5 leading-[1.45] text-snow/55">{s.label}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
