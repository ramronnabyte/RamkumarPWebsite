import { ExternalLink, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Certifications.module.css';

const memberships = [
  { name: 'IEEE Member', detail: 'Bangalore Section', url: 'https://www.ieee.org/',  color: '#0ea5e9', bg: 'rgba(14,165,233,0.12)' },
  { name: 'ACM Professional Member', detail: 'Association for Computing Machinery', url: 'https://www.acm.org/',  color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
  { name: 'AAAI Member', detail: 'Advancement of Artificial Intelligence', url: 'https://aaai.org/', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
];

// status: 'active' | 'expired' | 'completion'
const certGroups = [
  {
    label: 'Microsoft Azure', color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', abbr: 'AZ',
    certs: [
      { name: 'Azure Solutions Architect Expert', code: 'AZ-305', issued: 'Jun 2024', badge: 'Active · Jun 2028',  status: 'active',     verifyUrl: 'https://learn.microsoft.com/en-us/users/ramkumarp/credentials/2e0f6745d2329a76' },
      { name: 'Azure Virtual Desktop Specialty',  code: 'AZ-140', issued: 'Dec 2024', badge: 'Active · Dec 2026',  status: 'active' },
      { name: 'Azure Fundamentals',               code: 'AZ-900', issued: 'Dec 2022', badge: 'Issued Dec 2022',    status: 'completion' },
      { name: 'DevOps Engineer Expert',           code: 'AZ-400', issued: 'Jun 2024', badge: 'Expired Jun 2026',   status: 'expired' },
      { name: 'Azure Administrator Associate',    code: 'AZ-104', issued: 'Dec 2024', badge: 'Expired Jul 2026',   status: 'expired' },
      { name: 'Azure Network Engineer Associate', code: 'AZ-700', issued: 'Jun 2024', badge: 'Expired Jun 2025',   status: 'expired' },
      { name: 'Azure Developer Associate',        code: 'AZ-204', issued: 'Dec 2022', badge: 'Expired Dec 2023',   status: 'expired' },
    ],
  },
  {
    label: 'Anthropic AI', color: '#6366f1', bg: 'rgba(99,102,241,0.1)', abbr: 'AI',
    certs: [
      { name: 'Model Context Protocol: Advanced Topics', code: 'Anthropic', issued: 'Apr 2026', badge: 'Apr 2026', status: 'completion', verifyUrl: 'https://verify.skilljar.com/c/yxc7fs2knagh' },
      { name: 'Claude Code in Action',                   code: 'Anthropic', issued: 'Apr 2026', badge: 'Apr 2026', status: 'completion', verifyUrl: 'https://verify.skilljar.com/c/656fzxttd8oj' },
      { name: 'Building with the Claude API',            code: 'Anthropic', issued: 'Apr 2026', badge: 'Apr 2026', status: 'completion', verifyUrl: 'https://verify.skilljar.com/c/bm27g7nd4qve' },
      { name: 'Claude Code 101',                         code: 'Anthropic', issued: 'Apr 2026', badge: 'Apr 2026', status: 'completion', verifyUrl: 'https://verify.skilljar.com/c/f8bh2fwvs342' },
    ],
  },
  {
    label: 'LangChain Academy', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', abbr: 'LC',
    certs: [
      { name: 'Deep Agents', code: 'LangChain', issued: 'Jul 2026', badge: 'Jul 2026', status: 'completion', verifyUrl: 'https://academy.langchain.com/certificates/q6ievviiby' },
    ],
  },
  {
    label: 'Databricks', color: '#f97316', bg: 'rgba(249,115,22,0.1)', abbr: 'DB',
    certs: [
      { name: 'Get Started with Lakehouse Architecture on Databricks', code: 'Databricks', issued: 'Jul 2026', badge: 'Jul 2026', status: 'completion' },
      { name: 'Data Modeling Strategies',                              code: 'Databricks', issued: 'Jul 2026', badge: 'Jul 2026', status: 'completion' },
    ],
  },
  {
    label: 'Project Management Institute', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', abbr: 'PMI',
    certs: [
      { name: 'Introduction to Cognitive Project Management in AI (CPMAI)™', code: 'PMI', issued: 'Jul 2025', badge: 'Jul 2025', status: 'completion', verifyUrl: 'https://www.credly.com/badges/ffda3389-3f73-406e-b342-d322b904abdf/linked_in_profile' },
      { name: 'Data Landscape of GenAI for Project Managers',                code: 'PMI', issued: 'Jul 2025', badge: 'Jul 2025', status: 'completion', verifyUrl: 'https://www.credly.com/badges/2c6901c9-c0dc-4343-a368-b917f6bd248b/linked_in_profile' },
      { name: 'Talking to AI: Prompt Engineering for Project Managers',      code: 'PMI', issued: 'Jul 2025', badge: 'Jul 2025', status: 'completion', verifyUrl: 'https://www.credly.com/badges/43866063-2eaa-46dd-ab76-cadf8011f6ab/linked_in_profile' },
      { name: 'Practical Application of Gen AI for Project Managers',        code: 'PMI', issued: 'Jul 2025', badge: 'Jul 2025', status: 'completion', verifyUrl: 'https://www.credly.com/badges/3d7eca26-5862-4c9d-9d82-58ce98f5428b/linked_in_profile' },
      { name: 'Generative AI Overview for Project Managers',                 code: 'PMI', issued: 'Jul 2025', badge: 'Jul 2025', status: 'completion', verifyUrl: 'https://www.credly.com/badges/475d50b2-bda3-4b26-a7f5-f9e9c78d2172/linked_in_profile' },
    ],
  },
  {
    label: 'LinkedIn Learning', color: '#0a66c2', bg: 'rgba(10,102,194,0.1)', abbr: 'LI',
    certs: [
      { name: 'LLM Foundations: Vector Databases for Caching and RAG', code: 'LinkedIn', issued: 'Apr 2026', badge: 'Apr 2026', status: 'completion', verifyUrl: 'https://www.linkedin.com/learning/certificates/89f1635cd953e45796c26a4ec659e44f1da1c138b48638e18fa5d48bec594568' },
      { name: 'Enterprise Architecture Foundations',                    code: 'LinkedIn', issued: 'Apr 2026', badge: 'Apr 2026', status: 'completion', verifyUrl: 'https://www.linkedin.com/learning/certificates/f44c31ea3f719b82ceff2ab814c20fd85eb23e29f5f12b75c1dca0336e415779' },
    ],
  },
];

function statusStyle(status, groupColor) {
  if (status === 'active')     return { color: '#10b981', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.25)' };
  if (status === 'expired')    return { color: '#ef4444', background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.2)' };
  return { color: groupColor,  background: 'rgba(99,102,241,0.08)', borderColor: `${groupColor}25` };
}

export default function Certifications() {
  const ref = useScrollAnimation();

  return (
    <section className={`section ${styles.wrapper}`} id="certifications" ref={ref}>
      <div className="container">

        <div className="fade-up">
          <span className="section-label">Memberships &amp; Certifications</span>
          <h2 className="section-title">Professional Memberships <span>&amp; Credentials</span></h2>
          <p className="section-sub">
            Professional memberships · Cloud Architecture · Agentic AI · Generative AI · Enterprise Architecture
          </p>
        </div>

        {/* Professional Memberships */}
        <div className={`${styles.memberships} fade-up`}>
          {memberships.map(m => (
            <a
              key={m.name}
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.memberBadge}
              style={{ borderColor: `${m.color}40`, background: m.bg }}
            >
              <span className={styles.memberDot} style={{ background: m.color }} />
              <span>
                <strong style={{ color: m.color }}>{m.name}</strong>
                {m.detail && <span className={styles.memberDetail}> · {m.detail}</span>}
              </span>
              <ExternalLink size={11} style={{ color: m.color, flexShrink: 0 }} />
            </a>
          ))}
        </div>

        {/* Certification groups */}
        <div className={`${styles.groups} fade-up`}>
          {certGroups.map(group => (
            <div key={group.label} className={styles.group}>
              <div className={styles.groupLabel} style={{ color: group.color }}>
                <span className={styles.groupAbbr} style={{ background: group.bg }}>{group.abbr}</span>
                {group.label}
                <span className={styles.groupCount}>{group.certs.length}</span>
              </div>
              <div className={styles.certGrid}>
                {group.certs.map(cert => (
                  <div
                    key={cert.name}
                    className={`${styles.certCard} ${cert.status === 'expired' ? styles.expired : ''}`}
                  >
                    <div className={styles.certTop}>
                      <span className={styles.certCode} style={{ color: cert.status === 'expired' ? 'var(--text-faint)' : group.color }}>
                        {cert.code}
                      </span>
                      <span className={styles.certValidity} style={statusStyle(cert.status, group.color)}>
                        {cert.badge}
                      </span>
                    </div>
                    <div className={styles.certName}>{cert.name}</div>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.verifyLink}
                      >
                        Verify <ExternalLink size={10} style={{ display: 'inline', verticalAlign: 'middle' }} />
                      </a>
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
