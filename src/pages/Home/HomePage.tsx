import { AboutSection } from "./sections/AboutSection";
import Hero from "./sections/Hero";
import Industries from "./sections/Industries";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Testimonials from "./sections/Testimonials";

const HomePage = () => {
  return (
    <>
      <Hero />
      <AboutSection />
      <Services />
      <Industries />
      <Projects />
      <Testimonials />
    </>
  );
};

export default HomePage;
