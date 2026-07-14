import { lazy, Suspense, useEffect } from "react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Credibility from "./sections/Credibility";

// Everything below Credibility is code-split off the LCP path (perf round-7): the
// critical chunk is Header + Hero + Credibility only. The two chunks are prefetched
// during idle right after first paint, so they're downloaded before the user can
// scroll to them — no pop-in — while never competing with the hero for the network.
const BelowFold = lazy(() => import("./sections/BelowFold"));
const Footer = lazy(() => import("./sections/Footer"));

export default function App() {
  useEffect(() => {
    const prefetch = () => {
      void import("./sections/BelowFold");
      void import("./sections/Footer");
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (ric) ric(prefetch);
    else setTimeout(prefetch, 200);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <Suspense fallback={null}>
          <BelowFold />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
