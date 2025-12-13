import NavbarComp from "./NavbarComp";
import Hero from "./Hero";
import About from "./About";
import Contact from "./Contact";
import Skills from "./Skills";
import Certificate from "./Certificate";

export default function App() {
  return (
    <>
      <NavbarComp />
      <Hero />
      <About />
      <Skills/>
      <Certificate/>
      <Contact />
    </>
  );
}
