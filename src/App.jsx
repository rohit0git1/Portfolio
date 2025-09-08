import { useRef } from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (elementRef) => {
    elementRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
   
    <div className="bg-black text-white min-h-screen">
      <Navigation onNavClick={scrollToSection} refs={{ homeRef, aboutRef, projectsRef, skillsRef, contactRef }} />
      <main className="relative">
        <section ref={homeRef} id="home" className="min-h-screen relative">
          <Home />
        </section>
        <section ref={aboutRef} id="about" className="min-h-screen">
          <About />
        </section>
        <section ref={projectsRef} id="projects" className="min-h-screen">
          <Projects />
        </section>
        <section ref={skillsRef} id="skills" className="min-h-screen">
          <Skills />
        </section>
        <section ref={contactRef} id="contact" className="min-h-screen">
          <Contact />
        </section>
      </main>
    </div>
    </>
  );
}
