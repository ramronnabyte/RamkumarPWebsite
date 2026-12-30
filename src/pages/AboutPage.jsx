import SubPageNav from '../components/SubPageNav.jsx';
import About from '../components/About.jsx';
import PhotoCarousel from '../components/PhotoCarousel.jsx';
import Leadership from '../components/Leadership.jsx';
import Footer from '../components/Footer.jsx';

export default function AboutPage({ onBack }) {
  return (
    <>
      <SubPageNav onBack={onBack} title="About Ramkumar P" />
      <main>
        <About />
        <PhotoCarousel />
        <Leadership />
      </main>
      <Footer />
    </>
  );
}
