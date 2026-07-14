import Story from "./Story";
import Portfolio from "./Portfolio";
import Testimonials from "./Testimonials";
import Place from "./Place";
import Approach from "./Approach";
import Channel from "./Channel";
import Contact from "./Contact";

// Below-the-fold main sections, grouped into ONE lazy chunk (perf round-7) so the
// LCP-path bundle is only Header + Hero + Credibility. Grouped rather than one lazy
// import per section so a fast scroll can't hit a per-section null fallback (pop-in);
// the whole group arrives together and is prefetched during idle in App.tsx. Each
// section keeps its own once-in-view Reveal, so entrances still fire per section.
export default function BelowFold() {
  return (
    <>
      <Story />
      <Portfolio />
      <Testimonials />
      <Place />
      <Approach />
      <Channel />
      <Contact />
    </>
  );
}
