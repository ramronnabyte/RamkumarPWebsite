import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const links = [
  { href: '#about',          label: 'About' },
  { href: '#expertise',      label: 'Expertise' },
  { href: '#experience',     label: 'Experience' },
  { href: '#projects',       label: 'Projects' },
  { href: '#education',      label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact',        label: 'Contact' },
];

export default function Navbar({ onFrameworks }) {
  const [scrolled, setScrolled]     = useState(false);
  const [open, setOpen]             = useState(false);
  const [activeId, setActiveId]     = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId('#' + entry.target.id);
        });
      },
      { threshold: 0.25, rootMargin: '-80px 0px -45% 0px' }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>

        {/* Brand logo */}
        <a href="#home" className={styles.logo} aria-label="Ramkumar P Home">
          <img src="/logo-compact.png" alt="Ramkumar P" className={styles.logoMark} />
          <div className={styles.logoText}>
            <span className={styles.logoName}>Ramkumar P</span>
            <span className={styles.logoSub}>AI Architect</span>
          </div>
        </a>

        {/* Nav links */}
        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`${styles.navLink} ${activeId === l.href ? styles.navLinkActive : ''}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Frameworks quick-launch — href makes it crawlable; onClick keeps SPA behaviour */}
        <a
          href="/frameworks"
          className={styles.frameworksBtn}
          onClick={(e) => { e.preventDefault(); setOpen(false); onFrameworks?.(); }}
          title="69 CTO360 Frameworks"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <rect x="0.5" y="0.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="7.5" y="0.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="0.5" y="7.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.2"/>
            <rect x="7.5" y="7.5" width="5" height="5" rx="1.2" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
          Frameworks
        </a>

        {/* Current role badge */}
        <div className={styles.roleChip}>
          <span className={styles.roleChipDot} />
          <span>AI Architect @ CSG</span>
        </div>

        <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
