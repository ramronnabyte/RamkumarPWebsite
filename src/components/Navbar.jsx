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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>

        {/* Brand logo */}
        <a href="#home" className={styles.logo} aria-label="Ramkumar P Home">
          <img src="/logo-compact.png" alt="RP" className={styles.logoMark} />
          <div className={styles.logoText}>
            <span className={styles.logoName}>Ramkumar P</span>
            <span className={styles.logoSub}>AI Architect</span>
          </div>
        </a>

        {/* Nav links */}
        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {links.map(l => (
            <a key={l.href} href={l.href} className={styles.navLink} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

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
