import styles from './SkillsTicker.module.css';

const rows = [
  {
    color: '#0ea5e9', bg: 'rgba(14,165,233,0.08)', border: 'rgba(14,165,233,0.22)',
    duration: 50, reverse: false,
    items: ['AI & GenAI Architecture', 'LLM Systems Design', 'RAG Pipeline Architecture', 'Vector Database Integration', 'Agentic AI', 'Multi-Agent Systems', 'MLOps', 'AI Platform Engineering', 'Prompt Engineering at Scale', 'Model Context Protocol', 'Hallucination Mitigation', 'AI Governance', 'Responsible AI', 'Retrieval Evaluation'],
  },
  {
    color: '#6366f1', bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.22)',
    duration: 42, reverse: true,
    items: ['Enterprise Architecture', 'TOGAF', 'Zachman Framework', 'Strategic Planning', 'Technology Roadmap', 'Digital Transformation', 'C-Suite Communication', 'Business Alignment', 'Architecture Review & Governance', 'Stakeholder Governance', 'Multi-Cloud Design', 'HLD / LLD', 'Greenfield Architecture', 'Pre-Sales Architecture'],
  },
  {
    color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.22)',
    duration: 56, reverse: false,
    items: ['GPT-4', 'Claude Sonnet', 'Azure OpenAI', 'Azure AI Foundry', 'AWS Bedrock', 'SageMaker', 'LangChain', 'LangGraph', 'LlamaIndex', 'AutoGen', 'CrewAI', 'Semantic Kernel', 'Pinecone', 'pgvector', 'Chroma', 'Ragas', 'DeepEval', 'LangSmith', 'Arize', 'Weights & Biases'],
  },
  {
    color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.22)',
    duration: 46, reverse: true,
    items: ['CAD / PLM AI Automation', 'Autodesk Inventor', 'Siemens UG NX', 'Siemens Process Simulate', 'GraphRAG', 'GD&T Extraction', 'Engineering Data Traceability', 'CAD ↔ BOM Reconciliation', 'Knowledge Graphs', 'Computer Vision', 'OCR for Drawings', 'Engineering Rules Automation', 'FBOM / PLM / ERP Integration', 'Macro-to-AI Automation'],
  },
  {
    color: '#10b981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.22)',
    duration: 48, reverse: false,
    items: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Azure DevOps', 'Terraform', '.NET Core 8', 'React.js', 'Python', 'FastAPI', 'Power Automate', 'Copilot Studio', 'Zero Trust', 'IAM', 'NIST AI RMF', 'ISO/IEC 42001', 'Microservices', 'API Strategy', 'CI/CD'],
  },
];

function Row({ items, color, bg, border, duration, reverse }) {
  const doubled = [...items, ...items];
  return (
    <div className={styles.row} style={{ '--dur': `${duration}s`, '--dir': reverse ? 'reverse' : 'normal' }}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className={styles.pill}
            style={{ color, background: bg, borderColor: border }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function SkillsTicker() {
  return (
    <section className={styles.wrapper} aria-label="Core competencies and technical skills">
      <div className={styles.fade} />
      <div className={styles.rows}>
        {rows.map((r, i) => <Row key={i} {...r} />)}
      </div>
      <div className={`${styles.fade} ${styles.fadeRight}`} />
    </section>
  );
}
