import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Internship from "./components/Internship";
import Skills3D from "./components/Skills3D";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Certificates from "./components/Certificates";

export default function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About scrollY={scrollY} />
      <Internship/>
      <Skills3D />
      <Projects scrollY={scrollY} />
      <Certificates/>
      <Contact />
    </div>
  );
}
