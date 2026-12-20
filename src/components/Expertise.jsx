import { Brain, Cloud, Building2, TrendingUp } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Expertise.module.css';

const pillars = [
  {
    icon: Brain,
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.1)',
    title: 'AI & GenAI Architecture',
    items: [
      'LLM Systems Design & RAG Pipeline Architecture',
      'Multi-Agent & Agentic AI Systems',
      'MLOps & AI Platform Engineering',
      'Prompt Engineering & Hallucination Mitigation',
      'AI Governance & Responsible AI Frameworks',
      'Model Context Protocol (MCP) & Fine-Tuning',
      'Vector Database Strategy (Pinecone, pgvector, Chroma)',
      'AI Observability (Ragas, LangSmith, Arize, W&B)',
    ],
  },
  {
    icon: Cloud,
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.1)',
    title: 'Cloud & Platform Engineering',
    items: [
      'Multi-Cloud Design (Azure & AWS)',
      'Infrastructure as Code (IaC) & CI/CD Transformation',
      'Microservices & API Strategy',
      'DevOps & Platform Engineering (GitHub Actions, Azure DevOps)',
      'Kubernetes, Docker & Container Orchestration',
      'Azure OpenAI, AI Studio & AWS Bedrock',
      'Zero Trust Security & IAM Architecture',
      'Greenfield & Migration Architecture',
    ],
  },
  {
    icon: Building2,
    color: '#1e3a5f',
    bg: 'rgba(30,58,95,0.1)',
    title: 'Enterprise Architecture',
    items: [
      'TOGAF-Aligned Architecture Governance',
      'Zachman Framework Mapping',
      'HLD / LLD Design & Documentation',
      'Architecture Review Boards (ARB)',
      'Digital Transformation Strategy',
      'Technology Roadmap & Strategic Planning',
      'Business-IT Alignment & Value Realisation',
      'Pre-Sales Architecture & RFP Support',
    ],
  },
  {
    icon: TrendingUp,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    title: 'Leadership & Strategy',
    items: [
      'C-Suite Communication & Executive Advisory',
      'Cross-Functional Team Leadership (15+ engineers)',
      'Stakeholder Governance & Management',
      'Time-to-Market & Cost Optimisation',
      'Enterprise Programme Management',
      'Centre of Excellence (CoE) Establishment',
      'Vendor & Partner Management',
      'Strategic Technology Investment Decisions',
    ],
  },
];

export default function Expertise() {
  const ref = useScrollAnimation();

  return (
    <section className={`section ${styles.wrapper}`} id="expertise" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Core Competencies</span>
          <h2 className="section-title">Four Pillars of <span>Strategic Expertise</span></h2>
          <p className="section-sub">
            A rare combination of deep technical depth and executive-level breadth,
            built over 14+ years of enterprise architecture and AI platform delivery.
          </p>
        </div>

        <div className={styles.grid}>
          {pillars.map(p => (
            <div key={p.title} className={`${styles.card} scale-in`}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrap} style={{ background: p.bg, color: p.color }}>
                  <p.icon size={20} />
                </div>
                <div>
                  <div className={styles.cardTitle}>{p.title}</div>
                  <div className={styles.cardCount}>{p.items.length} competencies</div>
                </div>
              </div>
              <div className={styles.items}>
                {p.items.map(item => (
                  <div key={item} className={styles.item}>
                    <span className={styles.dot} style={{ background: p.color }} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
