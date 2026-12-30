import { Linkedin, Github, Globe, ExternalLink, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const socials = [
  { icon: Linkedin,    href: 'https://linkedin.com/in/palaniram',                  label: 'LinkedIn' },
  { icon: Github,      href: 'https://github.com/pganapathiramkumar-cell',         label: 'GitHub' },
  { icon: Globe,       href: 'https://www.ramvector.com',                          label: 'RamVector' },
  { icon: ExternalLink,href: 'https://orcid.org/0009-0006-9439-5067',              label: 'ORCID' },
  { icon: Mail,        href: 'mailto:pganapathiramkumar@gmail.com',                label: 'Email' },
  { icon: Mail,        href: 'mailto:ramkumarp4@acm.org',                          label: 'ACM Email' },
];

const navLinks = [
  { href: '/#about',          label: 'About' },
  { href: '/#expertise',      label: 'Expertise' },
  { href: '/#experience',     label: 'Experience' },
  { href: '/#ai-systems',     label: 'AI Systems' },
  { href: '/#projects',       label: 'Projects' },
  { href: '/#education',      label: 'Education' },
  { href: '/#certifications', label: 'Certifications' },
  { href: '/#research',       label: 'Research' },
  { href: '/#contact',        label: 'Contact' },
];

const pageLinks = [
  { href: '/about',      label: 'About Page' },
  { href: '/experience', label: 'Experience Page' },
  { href: '/research',   label: 'Research Page' },
  { href: '/frameworks', label: 'CTO360 Frameworks' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <div className={styles.logoMark}>R</div>
              <span className={styles.logoText}>Ramkumar P</span>
            </div>
            <p className={styles.tagline}>
              AI Architect · Enterprise Architect · Technology Strategist
            </p>
            <p className={styles.location}>Bangalore, India</p>
          </div>

          <nav className={styles.nav}>
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className={styles.navLink}>{l.label}</a>
            ))}
          </nav>
          <nav className={styles.nav}>
            {pageLinks.map(l => (
              <a key={l.href} href={l.href} className={styles.navLink}>{l.label}</a>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>
            © {new Date().getFullYear()} Ramkumar P · ramkumarp.in
          </span>
          <div className={styles.socials}>
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label={s.label}
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
