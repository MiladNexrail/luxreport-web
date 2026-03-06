import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Transformation from "./components/Transformation";
import Services from "./components/Services";
import Contact from "./components/Contact";
import HowItWorks from "./components/HowItWorks";
import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <ScrollReveal>
        <Transformation />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <Services />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <HowItWorks />
      </ScrollReveal>
      <ScrollReveal delay={100}>
        <Contact />
      </ScrollReveal>
    </>
  );
}
