import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Expertise from './components/Expertise.jsx';
import Experience from './components/Experience.jsx';
import AIShowcase from './components/AIShowcase.jsx';
import Projects from './components/Projects.jsx';
import TechStack from './components/TechStack.jsx';
import Education from './components/Education.jsx';
import Certifications from './components/Certifications.jsx';
import Research from './components/Research.jsx';
import Leadership from './components/Leadership.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <AIShowcase />
        <Projects />
        <TechStack />
        <Education />
        <Certifications />
        <Research />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
