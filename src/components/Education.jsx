import { GraduationCap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Education.module.css';

const degrees = [
  {
    degree: 'Doctor of Business Administration',
    institution: 'Walsh College, USA',
    year: 'Expected 2028',
    status: 'In Progress',
    color: '#6366f1',
    barColor: 'linear-gradient(90deg, #6366f1, #818cf8)',
    desc: 'Bridging technology leadership with business strategy at the doctoral level.',
  },
  {
    degree: 'PhD, Artificial Intelligence',
    institution: 'PES University',
    year: 'Nov 2026 – Present',
    status: 'In Progress',
    color: '#ec4899',
    barColor: 'linear-gradient(90deg, #ec4899, #f472b6)',
    desc: 'Doctoral research in AI, focusing on enterprise AI systems, agentic architectures, and responsible AI frameworks.',
  },
  {
    degree: 'Executive MBA (PGPMEx)',
    institution: 'Great Lakes Institute of Management',
    year: 'Oct 2025 – Jan 2027',
    status: 'Completed',
    color: '#f97316',
    barColor: 'linear-gradient(90deg, #f97316, #fb923c)',
    desc: 'Executive MBA covering Marketing Management, Decision Analytics, Business Strategy, Financial Management, Organisational Behaviour & HR, Business Process Management, Supply Chain Management, Operations Management, Machine Learning, Python and KNIME. Completed Dec 2026.',
  },
  {
    degree: 'CTO Leadership Programme',
    institution: 'IIM Lucknow',
    year: 'Nov 2026',
    status: 'Completed',
    color: '#f59e0b',
    barColor: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
    desc: 'Executive programme on CTO and technology leadership. Capstone: CTO360, a live decision-intelligence control tower applying 69 enterprise frameworks across strategy, risk, finance, and operations — built on the TEDIF model (AI recommends, human decides, audit trail).',
  },
  {
    degree: 'M.Tech, Data Science & Machine Learning',
    institution: 'PES University',
    year: '2026',
    status: 'Completed',
    color: '#0ea5e9',
    barColor: 'linear-gradient(90deg, #0ea5e9, #38bdf8)',
    desc: 'Deep expertise in ML algorithms, data pipelines, and applied AI systems.',
  },
  {
    degree: 'B.Tech, Information Technology',
    institution: 'Anna University',
    year: '2009',
    status: 'Completed',
    color: '#10b981',
    barColor: 'linear-gradient(90deg, #10b981, #34d399)',
    desc: 'Foundation in computer science, software engineering, and information systems.',
  },
];

export default function Education() {
  const ref = useScrollAnimation();

  return (
    <section className="section" id="education" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Education</span>
          <h2 className="section-title">Academic <span>Foundations & Future</span></h2>
          <p className="section-sub">
            From B.Tech to DBA, combining business leadership, data science,
            and technology engineering for the decade ahead.
          </p>
        </div>

        <div className={styles.grid}>
          {degrees.map(d => (
            <div key={d.degree} className={`${styles.card} fade-up`}>
              <div className={styles.topBar} style={{ background: d.barColor }} />
              <div className={styles.iconWrap} style={{ color: d.color, background: `${d.color}15` }}>
                <GraduationCap size={20} />
              </div>
              <div className={styles.degree}>{d.degree}</div>
              <div className={styles.institution}>{d.institution}</div>
              <p className={styles.desc}>{d.desc}</p>
              <div className={styles.footer}>
                <span className={styles.year}>{d.year}</span>
                <span
                  className={styles.status}
                  style={d.status === 'Completed' ? {
                    color: '#10b981', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.25)',
                  } : {
                    color: d.color, background: `${d.color}15`, borderColor: `${d.color}30`,
                  }}
                >
                  {d.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
