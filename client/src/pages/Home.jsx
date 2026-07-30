import ScrollProgress from "../components/layout/ScrollProgress";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Experience from "../components/sections/Experience";
import Certificates from "../components/sections/Certificates";
import Contact from "../components/sections/Contact";
import ThemeToggle from "../components/layout/ThemeToggle";
const Home = () => {
  return (
    <>
      <ScrollProgress />
      <ThemeToggle />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certificates />
      <Contact/>
      <Footer />
    </>
  );
};

export default Home;