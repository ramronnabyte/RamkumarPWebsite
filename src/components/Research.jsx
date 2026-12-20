import { ExternalLink, BookOpen, FlaskConical } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Research.module.css';

const publications = [
  {
    icon: Zap,
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.1)',
    type: 'Published Research',
    title: 'Vision React Code Generation System: Multi-Modal GenAI for Front-End Development',
    desc: 'Architected a multi-modal GenAI platform converting UI images and PDF mockups into production-ready React/Angular code, achieving 60–70% efficiency gain and ~40% cost reduction.',
    metrics: ['60–70% Efficiency Gain', '~40% Cost Reduction', '5–10 min Dev Time'],
    platform: 'Zenodo',
    doi: 'zenodo.org/records/19560631',
    href: 'https://zenodo.org/records/19560631',
  },
  {
    icon: HeartPulse,
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.1)',
    type: 'Peer-Reviewed Research',
    title: 'Automated ECG Classification System Using Deep Learning for Cardiac Abnormality Detection',
    desc: 'Designed and implemented a CNN and hybrid deep learning architecture to classify multiple cardiac conditions from 12-lead ECG signals with high accuracy.',
    metrics: ['CNN Architecture', '12-lead ECG Analysis', 'Multi-class Classification'],
    platform: 'Zenodo',
    doi: 'zenodo.org/records/19560252',
    href: 'https://zenodo.org/records/19560252',
  },
];

import { Zap, HeartPulse } from 'lucide-react';

export default function Research() {
  const ref = useScrollAnimation();

  return (
    <section className="section" id="research" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Research & Publications</span>
          <h2 className="section-title">Academic Contributions to <span>Applied AI</span></h2>
          <p className="section-sub">
            Bridging enterprise practice with academic rigour — peer-reviewed work published
            on Zenodo and indexed on ORCID.
          </p>
        </div>

        <div className={styles.grid}>
          {publications.map(pub => (
            <div key={pub.title} className={`${styles.card} fade-up`}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap} style={{ background: pub.bg, color: pub.color }}>
                  <BookOpen size={20} />
                </div>
                <span className={styles.type} style={{ color: pub.color, background: pub.bg }}>
                  <FlaskConical size={11} /> {pub.type}
                </span>
              </div>
              <h3 className={styles.title}>{pub.title}</h3>
              <p className={styles.desc}>{pub.desc}</p>
              <div className={styles.metrics}>
                {pub.metrics.map(m => (
                  <span key={m} className={styles.metric} style={{ color: pub.color, background: pub.bg }}>
                    {m}
                  </span>
                ))}
              </div>
              <div className={styles.meta}>
                <span className={styles.doi}>{pub.doi}</span>
                <a href={pub.href} target="_blank" rel="noopener noreferrer" className={styles.link} style={{ color: pub.color }}>
                  View on {pub.platform} <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.orcidRow} fade-up`}>
          <div className={styles.orcidCard}>
            <div className={styles.orcidIcon}>
              <span>iD</span>
            </div>
            <div>
              <div className={styles.orcidLabel}>ORCID Research Profile</div>
              <div className={styles.orcidId}>0009-0006-9439-5067</div>
            </div>
            <a href="https://orcid.org/0009-0006-9439-5067" target="_blank" rel="noopener noreferrer" className={styles.orcidBtn}>
              View Profile <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
