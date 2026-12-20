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
      'Spearheading AI transformation with the President, VP, AVP, GM and AGM across 5 business units, guiding 200+ engineers through a phased AI roadmap (Discover → Prioritise → MVP → Scale).',
      'Reduced engineering effort from ~1 day to ~5 minutes by converting legacy VB/C# macros into AI-driven automation across CAD/PLM platforms (Autodesk Inventor, Vault, Siemens UG NX).',
      'Designed a CAD → Drawing → FBOM traceability pipeline with engineering-criticality scoring (P0–P3) and Graph + RAG knowledge model for change-impact analysis.',
      'Automated welding, hole fastening and interference validation using hybrid RAG, ML-derived deterministic rules, deep learning and NLP.',
      'Established AI governance and security standards (Zero Trust, NIST AI RMF, ISO/IEC 42001) to scale AI safely across all business units.',
    ],
  },
  {
    company: 'Sonata Software',
    location: 'Bangalore, India · Onsite: Belfast, UK',
    role: 'Lead Digital Engineer, Solution Architect',
    dates: 'Feb 2022 – May 2026',
    current: false,
    color: '#6366f1',
    bullets: [
      'Architected production GenAI platform using Claude Sonnet/Haiku (AWS Bedrock) and Azure OpenAI Service, accelerating WinForms-to-React modernisation by 60% impacting 1,000+ enterprise users.',
      'Designed end-to-end RAG architecture: chunking strategy, vector store selection, retrieval evaluation pipeline, and hallucination-mitigation layer using pgvector and LangChain.',
      'Established AI governance framework covering responsible-AI controls, model access policies, and audit logging for a UK financial services client.',
      'Led 1,000+ Windows Server migration (2012 → 2019) with zero downtime, coordinating a 15-engineer cross-functional team; received formal client appreciation from Infosys.',
      'Modernised CI/CD from TeamCity to GitHub Actions; orchestrated GCP-to-Azure migration with Zero Trust IAM.',
    ],
  },
  {
    company: 'TE Connectivity',
    location: 'Bangalore, India',
    role: 'Senior Application Developer',
    dates: 'Nov 2020 – Feb 2022',
    current: false,
    color: '#f59e0b',
    bullets: [
      'Engineered enterprise project tracking platform with multi-feed data pipeline processing, reducing reporting latency for global operations teams.',
    ],
  },
  {
    company: 'Khusheim Industrial Equipment',
    location: 'Bangalore, India · Onsite: Dammam, Saudi Arabia',
    role: 'Senior Application Developer',
    dates: 'Aug 2017 – Nov 2020',
    current: false,
    color: '#ec4899',
    bullets: [
      'Delivered full-cycle ERP implementation (Trio ERP), managing direct C-suite stakeholder engagement across Saudi Arabia operations.',
    ],
  },
  {
    company: 'Unisys',
    location: 'Bangalore, India',
    role: 'Senior Application Developer',
    dates: 'May 2017 – Aug 2017',
    current: false,
    color: '#10b981',
    bullets: [
      'Delivered RPA and chatbot automation solutions on CI/CD pipelines, reducing manual processing effort across enterprise operations.',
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
          <strong>Earlier Roles: </strong>
          Application Developer, Cognizant (CTS), Chennai (Apr 2016 – Feb 2017) ·
          Software Engineer, Volen Software Services, Bangalore (Mar 2015 – Nov 2015) ·
          Software Engineer, HSR Industrial Consultants, Bangalore (Jul 2014 – Feb 2015) ·
          Analyst, Zenta, Chennai (Dec 2011 – Jun 2014)
        </div>
      </div>
    </section>
  );
}
