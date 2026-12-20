import { useState, useEffect } from 'react';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import PhotoCarousel from './components/PhotoCarousel.jsx';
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
import FrameworksPage from './pages/FrameworksPage.jsx';

const isFrameworksPath = () => window.location.pathname.startsWith('/frameworks');

export default function App() {
  const [page, setPage] = useState(isFrameworksPath() ? 'frameworks' : 'home');

  useEffect(() => {
    const handler = () => setPage(isFrameworksPath() ? 'frameworks' : 'home');
    window.addEventListener('popstate', handler);
    return () => window.removeEventListener('popstate', handler);
  }, []);

  const goTo = (path) => {
    window.history.pushState({}, '', path);
    setPage(path.startsWith('/frameworks') ? 'frameworks' : 'home');
    window.scrollTo(0, 0);
  };

  if (page === 'frameworks') {
    return <FrameworksPage onBack={() => goTo('/')} />;
  }

  return (
    <>
      <ScrollProgress />
      <Navbar onFrameworks={() => goTo('/frameworks')} />
      <main>
        <Hero />
        <About />
        <PhotoCarousel />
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
