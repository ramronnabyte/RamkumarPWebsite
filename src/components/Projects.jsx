import { ExternalLink, Github, Smartphone, Zap, HeartPulse, LayoutDashboard } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Projects.module.css';

const projects = [
  {
    icon: Smartphone,
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.1)',
    badges: [{ label: 'Live', color: '#10b981' }, { label: 'AI Platform', color: '#0ea5e9' }],
    title: 'RamVector: Enterprise RAG AI Assistant Platform',
    desc: 'Full-stack RAG AI assistant with React front-end, Python FastAPI back-end. 7-service microservices system (API Gateway, Steer, Skill, Auth, AI Orchestrator, Document, Notification) on PostgreSQL 16, Redis 7, and RabbitMQ 3.13.',
    impact: [
      { value: 'Live',   label: 'Production' },
      { value: '7',      label: 'Microservices' },
      { value: 'Multi',  label: 'LLM Support' },
    ],
    stack: ['React', 'Python', 'FastAPI', 'PostgreSQL 16', 'Redis 7', 'RabbitMQ', 'OpenAI GPT-4', 'Groq', 'Ollama', 'pgvector', 'Docker'],
    links: [
      { label: 'Live Demo', href: 'https://www.ramvector.com', primary: true },
      { label: 'GitHub',    href: 'https://github.com/pganapathiramkumar-cell/RamVectorWeb', primary: false },
    ],
    featured: true,
  },
  {
    icon: LayoutDashboard,
    color: '#D4AF37',
    bg: 'rgba(212,175,55,0.1)',
    badges: [{ label: 'Live', color: '#10b981' }, { label: 'IIM Lucknow Capstone', color: '#D4AF37' }],
    title: 'CTO360: Enterprise Technology Control Tower',
    desc: 'Capstone project from the IIM Lucknow CTO Programme. A live decision-intelligence platform simulating a 3-CTO team governing 3 enterprise business units across 16 departments. Built on TEDIF (AI recommends, humans decide, audit trail active) with 69 frameworks spanning strategy, finance, risk, operations and analytics.',
    impact: [
      { value: '69',    label: 'Frameworks Applied' },
      { value: '3',     label: 'Business Units' },
      { value: 'Live',  label: 'Decision Simulation' },
    ],
    stack: ['TEDIF Framework', 'Balanced Scorecard', 'OKRs', 'Cynefin', 'RAPID', 'Run-Grow-Transform', 'Three Horizons', 'ADKAR', 'Kotter 8 Steps', 'React', 'Vercel'],
    links: [
      { label: 'Live Platform', href: 'https://cto360.vercel.app', primary: true },
    ],
    featured: true,
  },
  {
    icon: Zap,
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.1)',
    badges: [{ label: 'Published', color: '#6366f1' }, { label: 'AI Innovation', color: '#f59e0b' }],
    title: 'Vision React Code Generation System',
    desc: 'Multi-modal GenAI platform converting UI images and PDF mockups into production-ready React/Angular code. Reduced front-end development effort from ~2 weeks to 5–10 minutes (60–70% efficiency gain), lowering delivery cost by ~40%. Peer-reviewed and published on Zenodo.',
    impact: [
      { value: '60–70%', label: 'Efficiency Gain' },
      { value: '~40%',   label: 'Cost Reduction' },
      { value: '5–10m',  label: 'Dev Time (was 2wks)' },
    ],
    stack: ['Multi-modal LLM', 'Azure OpenAI', 'GPT-4V', 'React', 'Angular', 'Python', 'Zenodo'],
    links: [
      { label: 'Zenodo Publication', href: 'https://zenodo.org/records/19560631', primary: true },
      { label: 'ORCID Profile',      href: 'https://orcid.org/0009-0006-9439-5067', primary: false },
    ],
    featured: true,
  },
  {
    icon: HeartPulse,
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.1)',
    badges: [{ label: 'Peer Reviewed', color: '#ec4899' }, { label: 'Research', color: '#10b981' }],
    title: 'Automated ECG Classification System Using Deep Learning',
    desc: 'Deep learning system for automated ECG classification and cardiac abnormality detection. Applied CNN and hybrid deep learning architectures to classify multiple cardiac conditions from 12-lead ECG signals. Published on Zenodo and indexed on ORCID.',
    impact: [
      { value: 'CNN',     label: 'Deep Learning' },
      { value: '12-lead', label: 'ECG Analysis' },
      { value: 'Pub.',    label: 'Zenodo & ORCID' },
    ],
    stack: ['Deep Learning', 'CNN', 'Python', 'TensorFlow', 'PyTorch', 'ECG Signal Processing', 'Zenodo'],
    links: [
      { label: 'Zenodo Publication', href: 'https://zenodo.org/records/19560252', primary: true },
      { label: 'ORCID Profile',      href: 'https://orcid.org/0009-0006-9439-5067', primary: false },
    ],
    featured: false,
  },
];

export default function Projects() {
  const ref = useScrollAnimation();

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Projects & Publications</span>
          <h2 className="section-title">Architecture in <span>Production</span></h2>
          <p className="section-sub">
            From enterprise AI platforms to peer-reviewed research, every project
            delivers measurable outcomes.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map(p => (
            <div key={p.title} className={`${styles.card} ${p.featured ? styles.featured : ''} scale-in`}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap} style={{ background: p.bg, color: p.color }}>
                  <p.icon size={20} />
                </div>
                <div className={styles.badges}>
                  {p.badges.map(b => (
                    <span key={b.label} className={styles.badge} style={{ color: b.color, background: `${b.color}15`, borderColor: `${b.color}30` }}>
                      {b.label}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.desc}>{p.desc}</p>

              <div className={styles.impact}>
                {p.impact.map(im => (
                  <div key={im.label} className={styles.impactItem}>
                    <span className={styles.impactValue} style={{ color: p.color }}>{im.value}</span>
                    <span className={styles.impactLabel}>{im.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.stack}>
                {p.stack.map(s => <span key={s} className={styles.stackTag}>{s}</span>)}
              </div>

              <div className={styles.actions}>
                {p.links.map(l => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.actionBtn} ${l.primary ? styles.primary : styles.ghost}`}
                  >
                    {l.label.includes('GitHub') ? <Github size={13} /> : <ExternalLink size={13} />}
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
