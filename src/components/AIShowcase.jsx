import { FileText, Scissors, Zap, Database, Brain, MessageSquare, Bot, Wrench, Network, Eye, GitBranch, Shield, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './AIShowcase.module.css';

const ragSteps = [
  { icon: FileText,      label: 'Document Ingestion', sub: 'PDF · DOCX · HTML',  color: '#0ea5e9' },
  { icon: Scissors,      label: 'Chunking Strategy',  sub: 'Semantic · Fixed',    color: '#6366f1' },
  { icon: Zap,           label: 'Embedding Model',    sub: 'ada-002 · BGE',       color: '#f59e0b' },
  { icon: Database,      label: 'Vector Store',       sub: 'Pinecone · pgvector', color: '#10b981' },
  { icon: Brain,         label: 'LLM Generation',     sub: 'GPT-4 · Claude',      color: '#ec4899' },
  { icon: MessageSquare, label: 'Grounded Response',  sub: 'Citations · Eval',    color: '#1e3a5f' },
];

const agentCards = [
  { icon: Bot,       color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',  title: 'Orchestrator Agent',       desc: 'Plans and routes tasks across specialist agents using LangGraph-style state machines.', tags: ['LangGraph', 'CrewAI', 'AutoGen', 'Semantic Kernel'] },
  { icon: Wrench,    color: '#6366f1', bg: 'rgba(99,102,241,0.1)', title: 'Tool-Use & MCP',            desc: 'Integrates external APIs, databases, and enterprise systems via Model Context Protocol.', tags: ['MCP', 'Function Calling', 'LangChain', 'RAG Tools'] },
  { icon: Network,   color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', title: 'Multi-Agent Collaboration', desc: 'Coordinates research, analysis, and synthesis agents in parallel pipelines with reflection loops.', tags: ['Multi-Agent', 'LlamaIndex', 'Reflection', 'CrewAI'] },
  { icon: Eye,       color: '#10b981', bg: 'rgba(16,185,129,0.1)',  title: 'Observability Layer',       desc: 'Instruments LLM calls with latency, cost, token usage, and hallucination metrics.', tags: ['Ragas', 'DeepEval', 'LangSmith', 'Arize'] },
  { icon: GitBranch, color: '#ec4899', bg: 'rgba(236,72,153,0.1)', title: 'MLOps Pipeline',            desc: 'Automated model deployment, versioning, A/B testing, and rollback via GitHub Actions.', tags: ['SageMaker', 'Azure MLOps', 'W&B', 'CI/CD'] },
  { icon: Shield,    color: '#1e3a5f', bg: 'rgba(30,58,95,0.1)',   title: 'AI Governance & Safety',    desc: 'Implements responsible AI guardrails, PII redaction, audit logging, and compliance controls.', tags: ['Responsible AI', 'Guardrails', 'DPIA', 'Zero Trust'] },
];

export default function AIShowcase() {
  const ref = useScrollAnimation();

  return (
    <section className={`section ${styles.wrapper}`} id="ai-systems" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">AI & GenAI Systems</span>
          <h2 className="section-title">Production-Grade <span>AI Architecture</span></h2>
          <p className="section-sub">
            Designing AI systems that survive contact with the enterprise — robust, observable,
            governed, and aligned to real business outcomes.
          </p>
        </div>

        <div className={`${styles.pipelineCard} fade-up`}>
          <div className={styles.pipelineTitle}>RAG Pipeline Architecture</div>
          <div className={styles.flow}>
            {ragSteps.map((step, i) => (
              <div key={step.label} className={styles.flowItem}>
                <div className={styles.flowNode}>
                  <div className={styles.flowIcon} style={{ color: step.color, background: `${step.color}15` }}>
                    <step.icon size={18} />
                  </div>
                  <div className={styles.flowLabel}>{step.label}</div>
                  <div className={styles.flowSub}>{step.sub}</div>
                </div>
                {i < ragSteps.length - 1 && (
                  <div className={styles.flowArrow}>
                    <ArrowRight size={14} color="var(--text-faint)" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.agentGrid}>
          {agentCards.map(card => (
            <div key={card.title} className={`${styles.agentCard} fade-up`}>
              <div className={styles.agentTop}>
                <div className={styles.agentIcon} style={{ background: card.bg, color: card.color }}>
                  <card.icon size={18} />
                </div>
                <span className={styles.agentTitle}>{card.title}</span>
              </div>
              <p className={styles.agentDesc}>{card.desc}</p>
              <div className={styles.agentTags}>
                {card.tags.map(t => <span key={t} className={styles.agentTag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
