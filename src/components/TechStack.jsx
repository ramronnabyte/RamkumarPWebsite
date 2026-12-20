import { Brain, Cloud, Layers, Terminal, Shield, BarChart2, Workflow, Database, Settings } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './TechStack.module.css';

const categories = [
  {
    icon: Settings, color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',
    name: 'CAD / PLM & Engineering AI',
    items: ['Autodesk Inventor', 'Autodesk Vault', 'Siemens UG NX', 'Siemens Process Simulate', 'FBOM / PLM / ERP Integration', 'Knowledge Graphs & GraphRAG', 'GD&T-aware Extraction', 'Computer Vision / OCR'],
  },
  {
    icon: Brain, color: '#6366f1', bg: 'rgba(99,102,241,0.1)',
    name: 'AI & GenAI Platforms',
    items: ['GPT-4 / GPT-4o', 'Claude Sonnet / Haiku (AWS Bedrock)', 'Azure OpenAI Service', 'Azure AI Foundry', 'Amazon SageMaker', 'Groq', 'Ollama (Local Models)', 'Azure AI Studio'],
  },
  {
    icon: Layers, color: '#ec4899', bg: 'rgba(236,72,153,0.1)',
    name: 'LLM Frameworks & Orchestration',
    items: ['LangChain', 'LangGraph', 'LlamaIndex', 'Semantic Kernel', 'AutoGen', 'CrewAI', 'Model Context Protocol (MCP)', 'Function Calling / Tool Use'],
  },
  {
    icon: Database, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',
    name: 'Vector DBs & Retrieval',
    items: ['Pinecone', 'pgvector (PostgreSQL 16)', 'Chroma', 'Weaviate', 'Embedding Models', 'Retrieval Evaluation', 'Chunking Strategy', 'Hallucination Mitigation'],
  },
  {
    icon: BarChart2, color: '#10b981', bg: 'rgba(16,185,129,0.1)',
    name: 'Evaluation & Observability',
    items: ['Ragas', 'DeepEval', 'LangSmith', 'Arize', 'Weights & Biases', 'Prometheus', 'OpenTelemetry', 'Sentry'],
  },
  {
    icon: Cloud, color: '#1e3a5f', bg: 'rgba(30,58,95,0.1)',
    name: 'Cloud & DevOps',
    items: ['Azure (VMs, App Services, Functions, SQL, Logic Apps, Key Vault, ARM)', 'AWS (Bedrock, SageMaker, EC2, Lambda)', 'GitHub Actions', 'Azure DevOps', 'Docker', 'Kubernetes', 'Terraform / ARM', 'Jenkins'],
  },
  {
    icon: Terminal, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)',
    name: 'Development Technologies',
    items: ['.NET Core 8', 'ASP.NET MVC', 'Python', 'FastAPI', 'React.js', 'React Native', 'Node.js', 'C#', 'REST APIs', 'GraphQL', 'PostgreSQL', 'Redis', 'RabbitMQ'],
  },
  {
    icon: Workflow, color: '#f97316', bg: 'rgba(249,115,22,0.1)',
    name: 'Power Platform',
    items: ['Power Automate', 'Power Apps', 'Copilot Studio', 'Logic Apps'],
  },
  {
    icon: Shield, color: '#ef4444', bg: 'rgba(239,68,68,0.1)',
    name: 'Security & Governance',
    items: ['Zero Trust Architecture', 'Azure Entra ID / Azure AD', 'Azure Key Vault', 'IAM', 'TOGAF', 'Zachman Framework', 'Responsible AI Controls', 'Audit Logging'],
  },
];

export default function TechStack() {
  const ref = useScrollAnimation();

  return (
    <section className={`section ${styles.wrapper}`} id="tech-stack" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Technology Stack</span>
          <h2 className="section-title">Tools of an <span>Enterprise Architect</span></h2>
          <p className="section-sub">
            Platform-agnostic, framework-fluent: choosing the right tool for the context,
            not defaulting to the familiar.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map(cat => (
            <div key={cat.name} className={`${styles.category} scale-in`}>
              <div className={styles.catHeader}>
                <div className={styles.catIcon} style={{ background: cat.bg, color: cat.color }}>
                  <cat.icon size={15} />
                </div>
                <span className={styles.catName}>{cat.name}</span>
              </div>
              <div className={styles.items}>
                {cat.items.map(item => (
                  <span key={item} className={styles.item}>
                    <span className={styles.itemDot} style={{ background: cat.color }} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
