import { CheckCircle, ExternalLink } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Certifications.module.css';

const certGroups = [
  {
    label: 'Microsoft Azure',
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.1)',
    abbr: 'AZ',
    certs: [
      { name: 'Azure Solutions Architect Expert',       code: 'AZ-305', validity: 'Valid Jun 2027',  credId: '2E0F6745D2329A76' },
      { name: 'DevOps Engineer Expert',                  code: 'AZ-400', validity: 'Valid Jun 2027',  credId: 'BCDBFD24151AFDF2' },
      { name: 'Azure Administrator Associate',           code: 'AZ-104', validity: 'Valid Jun 2027',  credId: '3F9790DB166F8EF5' },
      { name: 'Azure Network Engineer Associate',        code: 'AZ-700', validity: 'Valid Jun 2027',  credId: 'B82314B74FC4250D' },
      { name: 'Azure Virtual Desktop Specialty',         code: 'AZ-140', validity: 'Valid Jun 2027',  credId: 'A6F6C30E6CCF9E4A' },
      { name: 'Azure Fundamentals',                      code: 'AZ-900', validity: 'Issued Dec 2022', credId: '4D52F421641FD5CF' },
      { name: 'Azure Developer Associate',               code: 'AZ-204', validity: 'Expired Dec 2023',credId: 'FBFC34E2FC22ACA5', expired: true },
    ],
  },
  {
    label: 'Anthropic AI',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.1)',
    abbr: 'AI',
    certs: [
      { name: 'Model Context Protocol: Advanced Topics', code: 'Anthropic', validity: 'Apr 2026', credId: 'yxc7fs2knagh' },
      { name: 'Building with the Claude API',            code: 'Anthropic', validity: 'Apr 2026', credId: 'bm27g7nd4qve' },
      { name: 'Claude Code in Action',                   code: 'Anthropic', validity: 'Apr 2026', credId: '656fzxttd8oj' },
      { name: 'Claude Code 101',                         code: 'Anthropic', validity: 'Apr 2026', credId: 'f8bh2fwvs342' },
    ],
  },
  {
    label: 'Project Management Institute',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    abbr: 'PMI',
    certs: [
      { name: 'Introduction to Cognitive Project Management in AI (CPMAI)™', code: 'PMI', validity: 'Jul 2025' },
      { name: 'Data Landscape of GenAI for Project Managers',                code: 'PMI', validity: 'Jul 2025' },
      { name: 'Talking to AI: Prompt Engineering for Project Managers',      code: 'PMI', validity: 'Jul 2025' },
      { name: 'Practical Application of Gen AI for Project Managers',        code: 'PMI', validity: 'Jul 2025' },
      { name: 'Generative AI Overview for Project Managers',                 code: 'PMI', validity: 'Jul 2025' },
    ],
  },
  {
    label: 'LinkedIn Learning',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    abbr: 'LI',
    certs: [
      { name: 'LLM Foundations: Vector Databases for Caching and RAG', code: 'LinkedIn', validity: 'Apr 2026' },
      { name: 'Enterprise Architecture Foundations',                    code: 'LinkedIn', validity: 'Apr 2026' },
    ],
  },
];

export default function Certifications() {
  const ref = useScrollAnimation();
  const total  = certGroups.reduce((s, g) => s + g.certs.length, 0);
  const active = certGroups.reduce((s, g) => s + g.certs.filter(c => !c.expired).length, 0);

  return (
    <section className={`section ${styles.wrapper}`} id="certifications" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Certifications</span>
          <h2 className="section-title">Credentialed Across <span>AI, Cloud & Architecture</span></h2>
          <p className="section-sub">
            {total} industry certifications ({active} active) spanning enterprise cloud architecture,
            AI engineering, and cognitive project management — issued by Microsoft, Anthropic, PMI, and LinkedIn.
          </p>
        </div>

        <div className={styles.groups}>
          {certGroups.map(group => (
            <div key={group.label} className={`${styles.group} fade-up`}>
              <div className={styles.groupLabel} style={{ color: group.color }}>
                <span className={styles.groupAbbr} style={{ background: group.bg }}>{group.abbr}</span>
                {group.label}
                <span className={styles.groupCount}>{group.certs.length}</span>
              </div>
              <div className={styles.certGrid}>
                {group.certs.map(cert => (
                  <div
                    key={cert.name}
                    className={`${styles.certCard} ${cert.expired ? styles.expired : ''}`}
                  >
                    <div className={styles.certTop}>
                      <span className={styles.certCode} style={{ color: cert.expired ? 'var(--text-faint)' : group.color }}>
                        {cert.code}
                      </span>
                      <span
                        className={styles.certValidity}
                        style={cert.expired ? {
                          color: '#ef4444', background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.2)',
                        } : {
                          color: group.color, background: group.bg, borderColor: `${group.color}30`,
                        }}
                      >
                        {cert.validity}
                      </span>
                    </div>
                    <div className={styles.certName}>{cert.name}</div>
                    {cert.credId && (
                      <div className={styles.credId}>#{cert.credId.slice(0, 8)}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`${styles.viewAll} fade-up`}>
          <CheckCircle size={14} color="var(--accent-sky)" />
          <a href="https://www.linkedin.com/in/palaniram/details/certifications/" target="_blank" rel="noopener noreferrer">
            View all certifications on LinkedIn <ExternalLink size={12} style={{ display: 'inline' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
