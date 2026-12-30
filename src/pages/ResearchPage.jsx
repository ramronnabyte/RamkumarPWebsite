import SubPageNav from '../components/SubPageNav.jsx';
import Research from '../components/Research.jsx';
import Footer from '../components/Footer.jsx';

export default function ResearchPage({ onBack }) {
  return (
    <>
      <SubPageNav onBack={onBack} title="Ramkumar P - Research" />
      <main>
        <Research />
      </main>
      <Footer />
    </>
  );
}
