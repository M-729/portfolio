import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Experience from '../sections/Experience.jsx';
import Technologies from '../sections/Technologies.jsx';
import Skills from '../sections/Skills.jsx';
import Projects from '../sections/Projects.jsx';
import Education from '../sections/Education.jsx';
import HireMe from '../sections/HireMe.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Technologies />
        <Skills />
        <Projects />
        <Education />
        <HireMe />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
