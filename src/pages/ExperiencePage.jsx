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

    document.title = 'Experience & Education — Ramkumar P | 14+ Years Enterprise AI';
    metaDesc?.setAttribute('content', '14+ years of enterprise technology delivery — from RPA and ERP to production GenAI platforms. Currently AI Architect at Creative Synergies Group. Qualifications: M.Tech Data Science, IIM Lucknow CTO Programme, PhD (AI) researcher.');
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
