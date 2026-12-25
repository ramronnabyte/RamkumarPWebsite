import { useEffect } from 'react';
import SubPageNav from '../components/SubPageNav.jsx';
import Research from '../components/Research.jsx';
import Footer from '../components/Footer.jsx';

export default function ResearchPage({ onBack }) {
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc  = document.querySelector('meta[name="description"]');
    const prevDesc  = metaDesc?.getAttribute('content');
    const canon     = document.querySelector('link[rel="canonical"]');
    const prevCanon = canon?.getAttribute('href');

    document.title = 'Ramkumar P — AI Research & Publications | ORCID Indexed';
    metaDesc?.setAttribute('content', 'Research publications by Ramkumar P — AI Architect and PhD researcher at PES University. Published on Zenodo, indexed on ORCID. Topics: multi-modal GenAI, React code generation, ECG deep learning classification.');
    canon?.setAttribute('href', 'https://ramkumarp.in/research');

    return () => {
      document.title = prevTitle;
      metaDesc?.setAttribute('content', prevDesc);
      canon?.setAttribute('href', prevCanon);
    };
  }, []);

  return (
    <>
      <SubPageNav onBack={onBack} title="Research & Publications" />
      <main>
        <Research />
      </main>
      <Footer />
    </>
  );
}
