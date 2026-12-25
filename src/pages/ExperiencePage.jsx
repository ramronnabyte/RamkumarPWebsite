import { useEffect } from 'react';
import SubPageNav from '../components/SubPageNav.jsx';
import Experience from '../components/Experience.jsx';
import Education from '../components/Education.jsx';
import Footer from '../components/Footer.jsx';

export default function ExperiencePage({ onBack }) {
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc  = document.querySelector('meta[name="description"]');
    const prevDesc  = metaDesc?.getAttribute('content');
    const canon     = document.querySelector('link[rel="canonical"]');
    const prevCanon = canon?.getAttribute('href');

    document.title = 'Ramkumar P — Professional Experience | 14+ Years Enterprise AI';
    metaDesc?.setAttribute('content', 'Ramkumar P — 14+ years enterprise technology and AI delivery. AI Architect at Creative Synergies Group, Bangalore. M.Tech Data Science & ML (PES University), CTO Leadership Programme (IIM Lucknow), PhD (AI) researcher.');
    canon?.setAttribute('href', 'https://ramkumarp.in/experience');

    return () => {
      document.title = prevTitle;
      metaDesc?.setAttribute('content', prevDesc);
      canon?.setAttribute('href', prevCanon);
    };
  }, []);

  return (
    <>
      <SubPageNav onBack={onBack} title="Experience & Education" />
      <main>
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}
