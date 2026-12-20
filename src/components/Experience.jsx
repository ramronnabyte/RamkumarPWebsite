import { MapPin, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Experience.module.css';

const experiences = [
  {
    company: 'Creative Synergies Group',
    location: 'Bangalore, India',
    role: 'AI Architect',
    dates: 'Sep 2026 – Present',
    current: true,
    color: '#0ea5e9',
    bullets: [
      'Leading enterprise AI transformation across 5 business units, working directly with executive leadership to deliver a phased AI adoption roadmap from discovery through production scale for 200+ engineers.',
      'Built AI-driven automation for CAD/PLM engineering workflows on Autodesk Inventor and Siemens UG NX, compressing multi-hour engineering cycles to minutes.',
      'Architected AI governance standards aligned with NIST AI RMF and ISO/IEC 42001, enabling safe and scalable AI deployment across the organisation.',
    ],
  },
];

export default function Experience() {
  const ref = useScrollAnimation();

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Work Experience</span>
          <h2 className="section-title">14+ Years of <span>Enterprise Delivery</span></h2>
          <p className="section-sub">
            From RPA and ERP to production GenAI platforms, a consistent track record of
            designing and delivering complex systems at enterprise scale.
          </p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={exp.company} className={`${styles.entry} fade-up`}>
              <div className={styles.timelineLeft}>
                <div className={styles.dot} style={{ background: exp.color }} />
                {i < experiences.length - 1 && <div className={styles.line} />}
              </div>
              <div className={styles.card} style={{ borderTopColor: exp.color }}>
                <div className={styles.cardTop}>
                  <div>
                    <div className={styles.company}>
                      {exp.company}
                      {exp.current && <span className={styles.currentBadge}>Current</span>}
                    </div>
                    <div className={styles.role}>{exp.role}</div>
                  </div>
                  <div className={styles.meta}>
                    <div className={styles.metaItem}>
                      <Calendar size={12} />
                      {exp.dates}
                    </div>
                    <div className={styles.metaItem}>
                      <MapPin size={12} />
                      {exp.location}
                    </div>
                  </div>
                </div>
                <div className={styles.bullets}>
                  {exp.bullets.map((b, j) => (
                    <div key={j} className={styles.bullet}>
                      <span className={styles.bulletDot} style={{ background: exp.color }} />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.earlier} fade-up`}>
          <strong>Previous Roles: </strong>
          Lead Digital Engineer and Solution Architect, Sonata Software, Bangalore / Belfast, UK (2022–2026) ·
          Senior Application Developer, TE Connectivity, Bangalore (2020–2022) ·
          Senior Application Developer, Khusheim Industrial Equipment, Saudi Arabia (2017–2020) ·
          Senior Application Developer, Unisys, Bangalore (2017) ·
          Application Developer, Cognizant, Chennai (2016–2017) ·
          Software Engineer, Volen Software Services, Bangalore (2015)
        </div>
      </div>
    </section>
  );
}
