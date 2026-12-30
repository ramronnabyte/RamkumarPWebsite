import { Mail, Phone, Linkedin, Globe, Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './About.module.css';

const profile = [
  { icon: Mail,        label: 'pganapathiramkumar@gmail.com', href: 'mailto:pganapathiramkumar@gmail.com' },
  { icon: Mail,        label: 'ramkumarp4@acm.org',           href: 'mailto:ramkumarp4@acm.org' },
  { icon: Phone,       label: '+91 7996656111',               href: 'tel:+917996656111' },
  { icon: Linkedin,    label: 'linkedin.com/in/palaniram',    href: 'https://linkedin.com/in/palaniram', ext: true },
  { icon: Globe,       label: 'ramkumarp.in',                 href: 'https://ramkumarp.in', ext: true },
  { icon: Globe,       label: 'ramvector.com',                href: 'https://www.ramvector.com', ext: true },
  { icon: Github,      label: 'pganapathiramkumar-cell',      href: 'https://github.com/pganapathiramkumar-cell', ext: true },
  { icon: ExternalLink,label: 'ORCID: 0009-0006-9439-5067',  href: 'https://orcid.org/0009-0006-9439-5067', ext: true },
];

const memberships = ['AAAI', 'IEEE', 'ACM'];

const highlights = [
  { color: '#0ea5e9', label: 'AI Transformation', desc: 'Leading AI-driven automation across CAD/PLM platforms, reducing engineering effort from ~1 day to ~5 minutes for 200+ engineers.' },
  { color: '#1e3a5f', label: 'Production GenAI', desc: 'Architected Claude (Bedrock) + Azure OpenAI platforms achieving 60% delivery acceleration across 1,000+ enterprise users.' },
  { color: '#6366f1', label: 'Multi-Cloud Delivery', desc: 'Greenfield and migration programmes across Azure and AWS at enterprise scale across UK, India, and Saudi Arabia.' },
  { color: '#10b981', label: 'AI Governance', desc: 'Established enterprise AI governance frameworks (NIST AI RMF, ISO/IEC 42001, Zero Trust) with responsible-AI controls.' },
];

export default function About() {
  const ref = useScrollAnimation();

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          <div className={`${styles.left} fade-left`}>
            <span className="section-label">About Me</span>
            <h2 className="section-title">Architecting <span>AI-Driven</span> Enterprise Transformation</h2>

            <p className={styles.bio}>
              <strong>Ramkumar P</strong> (Ganapathi Ramkumar Palanivelu) is an Enterprise AI Architect with 14+ years designing
              and delivering scalable AI platforms, multi-cloud architectures, and enterprise transformation
              programmes. Currently leading AI-driven engineering automation across CAD/PLM platforms
              with the President and senior leadership at Creative Synergies Group.
            </p>
            <p className={styles.bio}>
              Architecting production GenAI systems using Claude (AWS Bedrock), Azure OpenAI Service, and
              GPT-4, driving 60% delivery acceleration across 1,000+ enterprise users. Creator of
              <strong> RamVector</strong>, a full-stack RAG AI assistant platform. TOGAF/Zachman aligned,
              Azure Solutions Architect Expert (AZ-305), Anthropic Certified.
            </p>

            <div className={styles.highlights}>
              {highlights.map(h => (
                <div key={h.label} className={styles.highlight}>
                  <div className={styles.highlightBar} style={{ background: h.color }} />
                  <div>
                    <div className={styles.highlightLabel}>{h.label}</div>
                    <div className={styles.highlightDesc}>{h.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.right} fade-right`}>
            <div className={styles.profileCard}>
              <div className={styles.profileHeader}>
                <figure className={styles.profileFigure}>
                  <img
                    src="/ramkumar-p-profile-1x1.jpg"
                    alt="Ramkumar P – Enterprise AI Architect and AI Researcher, Bangalore, India"
                    className={styles.profileAvatar}
                    width="400"
                    height="400"
                    loading="eager"
                    fetchpriority="high"
                  />
                  <figcaption className={styles.profileCaption}>
                    Ramkumar P, AI Architect, Bangalore
                  </figcaption>
                </figure>
                <div>
                  <div className={styles.profileName}>Ramkumar P</div>
                  <div className={styles.profileRole}>AI Architect · Enterprise Architect</div>
                  <div className={styles.profileLocation}>Bangalore, India</div>
                </div>
              </div>
              <div className={styles.profileLinks}>
                {profile.map(p => (
                  <a
                    key={p.label}
                    href={p.href}
                    target={p.ext ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={styles.profileLink}
                  >
                    <p.icon size={14} className={styles.profileLinkIcon} />
                    <span>{p.label}</span>
                  </a>
                ))}
              </div>
              <div className={styles.membershipsRow}>
                <span className={styles.memberLabel}>Professional Member:</span>
                {memberships.map(m => (
                  <span key={m} className={styles.memberChip}>{m}</span>
                ))}
              </div>
              <div className={styles.profileFooter}>
                <span className={styles.currentBadge}>
                  <span className={styles.currentDot} />
                  <span>AI Architect · Creative Synergies Group</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
