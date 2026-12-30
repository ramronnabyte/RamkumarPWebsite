import SubPageNav from '../components/SubPageNav.jsx';
import Experience from '../components/Experience.jsx';
import Education from '../components/Education.jsx';
import Footer from '../components/Footer.jsx';

export default function ExperiencePage({ onBack }) {
  return (
    <>
      <SubPageNav onBack={onBack} title="Ramkumar P - Experience" />
      <main>
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}
