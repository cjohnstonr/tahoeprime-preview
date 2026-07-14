import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Credibility from "./sections/Credibility";
import Story from "./sections/Story";
import Portfolio from "./sections/Portfolio";
import Testimonials from "./sections/Testimonials";
import Place from "./sections/Place";
import Approach from "./sections/Approach";
import Channel from "./sections/Channel";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Credibility />
        <Story />
        <Portfolio />
        <Testimonials />
        <Place />
        <Approach />
        <Channel />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
