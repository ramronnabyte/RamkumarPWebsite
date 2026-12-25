import { useState, useEffect } from 'react';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import SkillsTicker from './components/SkillsTicker.jsx';
import FrameworksShowcase from './components/FrameworksShowcase.jsx';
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
import AboutPage from './pages/AboutPage.jsx';
import ResearchPage from './pages/ResearchPage.jsx';
import ExperiencePage from './pages/ExperiencePage.jsx';

const getPage = (path) => {
  if (path.startsWith('/frameworks')) return 'frameworks';
  if (path.startsWith('/about'))      return 'about';
  if (path.startsWith('/research'))   return 'research';
  if (path.startsWith('/experience')) return 'experience';
  return 'home';
};

export default function App() {
  const [page, setPage] = useState(getPage(window.location.pathname));

  useEffect(() => {
    const handler = () => setPage(getPage(window.location.pathname));
    window.addEventListener('popstate', handler);
    return () => window.removeEventListener('popstate', handler);
  }, []);

  const goTo = (path) => {
    window.history.pushState({}, '', path);
    setPage(getPage(path));
    window.scrollTo(0, 0);
  };

  if (page === 'frameworks') return <FrameworksPage onBack={() => goTo('/')} />;
  if (page === 'about')      return <AboutPage      onBack={() => goTo('/')} />;
  if (page === 'research')   return <ResearchPage   onBack={() => goTo('/')} />;
  if (page === 'experience') return <ExperiencePage onBack={() => goTo('/')} />;

  return (
    <>
      <ScrollProgress />
      <Navbar onFrameworks={() => goTo('/frameworks')} />
      <main>
        <Hero />
        <SkillsTicker />
        <FrameworksShowcase onFrameworks={() => goTo('/frameworks')} />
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
