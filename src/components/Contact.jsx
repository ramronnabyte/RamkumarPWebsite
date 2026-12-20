import { Mail, Phone, Linkedin, Globe, Github, ExternalLink, ArrowRight, Send } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Contact.module.css';

const contactLinks = [
  { icon: Mail,        color: '#6366f1', bg: 'rgba(99,102,241,0.1)',  label: 'Email',       value: 'pganapathiramkumar@gmail.com', href: 'mailto:pganapathiramkumar@gmail.com' },
  { icon: Mail,        color: '#ec4899', bg: 'rgba(236,72,153,0.1)', label: 'ACM Email',    value: 'ramkumarp4@acm.org',           href: 'mailto:ramkumarp4@acm.org' },
  { icon: Phone,       color: '#10b981', bg: 'rgba(16,185,129,0.1)',  label: 'Phone',       value: '+91 7996656111',               href: 'tel:+917996656111' },
  { icon: Linkedin,    color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',  label: 'LinkedIn',    value: 'linkedin.com/in/palaniram',    href: 'https://linkedin.com/in/palaniram', ext: true },
  { icon: Globe,       color: '#1e3a5f', bg: 'rgba(30,58,95,0.1)',   label: 'Personal Site',value: 'ramkumarp.in',                href: 'https://www.ramkumarp.in', ext: true },
  { icon: Globe,       color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  label: 'AI Platform', value: 'ramvector.com',                href: 'https://www.ramvector.com', ext: true },
  { icon: Github,      color: '#334155', bg: 'rgba(51,65,85,0.1)',   label: 'GitHub',       value: 'pganapathiramkumar-cell',      href: 'https://github.com/pganapathiramkumar-cell', ext: true },
  { icon: ExternalLink,color: '#a6ce39', bg: 'rgba(166,206,57,0.12)',label: 'ORCID',        value: '0009-0006-9439-5067',          href: 'https://orcid.org/0009-0006-9439-5067', ext: true },
];

const roles = [
  'Chief Architect / VP of Architecture',
  'Principal AI Architect (GenAI / LLM Platforms)',
  'Enterprise Architecture Lead or Director',
  'VP Engineering / Head of Architecture',
  'Strategic Advisory & Pre-Sales Architecture',
];

const tracks = [
  { label: 'Full-Time Roles',    desc: 'Open to senior AI/Enterprise Architect and leadership positions globally.',   color: '#0ea5e9' },
  { label: 'Advisory / Board',   desc: 'Strategic advisory engagements, board technology roles, and CTO-level mentoring.', color: '#6366f1' },
  { label: 'Speaking / Research',desc: 'Conference talks, enterprise AI workshops, and collaborative research projects.', color: '#10b981' },
];

export default function Contact() {
  const ref = useScrollAnimation();

  return (
    <section className={`section ${styles.wrapper}`} id="contact" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Build <span>Something Significant</span></h2>
        </div>

        <div className={styles.inner}>
          <div className={`${styles.left} fade-up`}>
            <div className={styles.availability}>
              <span className={styles.availDot} />
              Open to new opportunities
            </div>

            <p className={styles.intro}>
              Whether you're evaluating architecture leadership for an AI transformation programme,
              building a GenAI platform from the ground up, or seeking advisory expertise —
              let's start a conversation.
            </p>

            <div className={styles.tracks}>
              {tracks.map(t => (
                <div key={t.label} className={styles.track}>
                  <div className={styles.trackDot} style={{ background: t.color }} />
                  <div>
                    <div className={styles.trackLabel}>{t.label}</div>
                    <div className={styles.trackDesc}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.contactLinks}>
              {contactLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.ext ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <div className={styles.contactIcon} style={{ background: link.bg, color: link.color }}>
                    <link.icon size={16} />
                  </div>
                  <div className={styles.contactInfo}>
                    <span className={styles.contactLabel}>{link.label}</span>
                    <span className={styles.contactValue}>{link.value}</span>
                  </div>
                  <ArrowRight size={14} className={styles.arrow} />
                </a>
              ))}
            </div>
          </div>

          <div className={`${styles.right} fade-up`}>
            <div className={styles.ctaCard}>
              <div className={styles.ctaHeader}>
                <div className={styles.ctaTitle}>Target Roles</div>
                <div className={styles.ctaSub}>Actively considering opportunities in:</div>
              </div>
              <div className={styles.roles}>
                {roles.map(r => (
                  <div key={r} className={styles.role}>
                    <span className={styles.roleDot} />
                    {r}
                  </div>
                ))}
              </div>
              <div className={styles.ctaBtns}>
                <a href="mailto:pganapathiramkumar@gmail.com" className={`${styles.ctaBtn} ${styles.ctaBtnPrimary}`}>
                  <Send size={14} /> Send an Email
                </a>
                <a href="https://linkedin.com/in/palaniram" target="_blank" rel="noopener noreferrer" className={`${styles.ctaBtn} ${styles.ctaBtnOutline}`}>
                  <Linkedin size={14} /> LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
