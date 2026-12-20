import { useEffect } from 'react';
import SubPageNav from '../components/SubPageNav.jsx';
import About from '../components/About.jsx';
import PhotoCarousel from '../components/PhotoCarousel.jsx';
import Leadership from '../components/Leadership.jsx';
import Footer from '../components/Footer.jsx';

export default function AboutPage({ onBack }) {
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc  = document.querySelector('meta[name="description"]');
    const prevDesc  = metaDesc?.getAttribute('content');
    const canon     = document.querySelector('link[rel="canonical"]');
    const prevCanon = canon?.getAttribute('href');

    document.title = 'About Ramkumar P — AI Architect | Enterprise Technology Leader';
    metaDesc?.setAttribute('content', 'About Ramkumar P — Enterprise AI Architect with 14+ years building production AI platforms, RAG pipelines and multi-cloud architectures. AI Architect at Creative Synergies Group, Bangalore. Member of AAAI, IEEE and ACM.');
    canon?.setAttribute('href', 'https://ramkumarp.in/about');

    return () => {
      document.title = prevTitle;
      metaDesc?.setAttribute('content', prevDesc);
      canon?.setAttribute('href', prevCanon);
    };
  }, []);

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
