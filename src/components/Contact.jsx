import { Mail, Phone, Linkedin, Globe, Github, ExternalLink, ArrowRight, Send } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Contact.module.css';

const contactLinks = [
  { icon: Mail,        color: '#6366f1', bg: 'rgba(99,102,241,0.1)',  label: 'Email',       value: 'pganapathiramkumar@gmail.com', href: 'mailto:pganapathiramkumar@gmail.com' },
  { icon: Mail,        color: '#ec4899', bg: 'rgba(236,72,153,0.1)', label: 'ACM Email',    value: 'ramkumarp4@acm.org',           href: 'mailto:ramkumarp4@acm.org' },
  { icon: Mail,        color: '#D4AF37', bg: 'rgba(212,175,55,0.12)',label: 'IIM Lucknow Alumni', value: 'MDPL004857@iimlexecalumni.ac.in', href: 'mailto:MDPL004857@iimlexecalumni.ac.in' },
  { icon: Phone,       color: '#10b981', bg: 'rgba(16,185,129,0.1)',  label: 'Phone',       value: '+91 7996656111',               href: 'tel:+917996656111' },
  { icon: Linkedin,    color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',  label: 'LinkedIn',    value: 'linkedin.com/in/palaniram',    href: 'https://linkedin.com/in/palaniram', ext: true },
  { icon: Globe,       color: '#1e3a5f', bg: 'rgba(30,58,95,0.1)',   label: 'Personal Site',value: 'ramkumarp.in',                href: 'https://ramkumarp.in', ext: true },
  { icon: Globe,       color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  label: 'AI Platform', value: 'ramvector.com',                href: 'https://www.ramvector.com', ext: true },
  { icon: Github,      color: '#334155', bg: 'rgba(51,65,85,0.1)',   label: 'GitHub',       value: 'pganapathiramkumar-cell',      href: 'https://github.com/pganapathiramkumar-cell', ext: true },
  { icon: ExternalLink,color: '#a6ce39', bg: 'rgba(166,206,57,0.12)',label: 'ORCID',        value: '0009-0006-9439-5067',          href: 'https://orcid.org/0009-0006-9439-5067', ext: true },
];

const engagements = [
  'Enterprise AI Strategy Advisory & Board Consulting',
  'Conference Keynotes & Enterprise AI Workshops',
  'Joint AI Research & PhD Academic Partnerships',
  'Zenodo Publications & Open-Source Collaboration',
  'Guest Lectures & University AI Curriculum Input',
];

const tracks = [
  { label: 'Advisory & Consulting', desc: 'Strategic AI and enterprise architecture advisory, board technology roles, and CTO-level mentoring.', color: '#D4AF37' },
  { label: 'Speaking & Workshops',  desc: 'Conference keynotes, enterprise AI workshops, panel discussions, and university guest lectures.', color: '#4f46e5' },
  { label: 'Research Collaboration',desc: 'Joint AI research, PhD collaborations, Zenodo publications, and academic partnerships.', color: '#059669' },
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
              AI Architect · Creative Synergies Group · Bangalore
            </div>

            <p className={styles.intro}>
              Currently building enterprise AI transformation at Creative Synergies Group.
              Available for strategic advisory engagements, conference speaking, research
              collaborations, and academic partnerships. Let's connect.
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
                <div className={styles.ctaTitle}>Advisory & Collaboration</div>
                <div className={styles.ctaSub}>Open to engaging on:</div>
              </div>
              <div className={styles.roles}>
                {engagements.map(r => (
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
