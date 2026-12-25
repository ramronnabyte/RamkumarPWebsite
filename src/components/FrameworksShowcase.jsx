import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './FrameworksShowcase.module.css';

const categories = [
  {
    label: 'Strategy',
    color: '#2563eb', bg: 'rgba(37,99,235,0.09)', border: 'rgba(37,99,235,0.24)',
    items: ['SWOT', 'PESTLE', 'Porter Five Forces', 'Porter Generic Strategies', 'Porter Value Chain', 'VRIO', 'Mintzberg 5Ps', 'Rumelt Strategy Tests'],
  },
  {
    label: 'Growth & Portfolio',
    color: '#10b981', bg: 'rgba(16,185,129,0.09)', border: 'rgba(16,185,129,0.24)',
    items: ['Ansoff Matrix', 'BCG Growth-Share Matrix', 'Blue Ocean Strategy', 'Three Horizons', 'Run-Grow-Transform', 'Value vs Effort Matrix'],
  },
  {
    label: 'Execution',
    color: '#8b5cf6', bg: 'rgba(139,92,246,0.09)', border: 'rgba(139,92,246,0.24)',
    items: ['Balanced Scorecard', 'OKRs', 'Strategy Maps', 'Stage-Gate'],
  },
  {
    label: 'Innovation & Customer',
    color: '#ec4899', bg: 'rgba(236,72,153,0.09)', border: 'rgba(236,72,153,0.24)',
    items: ['Lean Startup', 'Design Thinking', 'Jobs-to-be-Done', 'Value Proposition Canvas', 'Business Model Canvas', 'Diffusion of Innovations', 'Crossing the Chasm'],
  },
  {
    label: 'Platforms',
    color: '#06b6d4', bg: 'rgba(6,182,212,0.09)', border: 'rgba(6,182,212,0.24)',
    items: ['Pipeline vs Platform', 'Network Effects', 'Winner-Take-All', 'Open vs Closed Architecture', 'Modularity × Coordination', 'XaaS (Anything as a Service)'],
  },
  {
    label: 'Organisation & Change',
    color: '#f59e0b', bg: 'rgba(245,158,11,0.09)', border: 'rgba(245,158,11,0.24)',
    items: ['McKinsey 7S', 'Galbraith Star Model', 'Operating Model Canvas', 'Kotter 8 Steps', 'ADKAR', 'Lewin Change Model', 'Theory E vs Theory O'],
  },
  {
    label: 'Decision-Making',
    color: '#6366f1', bg: 'rgba(99,102,241,0.09)', border: 'rgba(99,102,241,0.24)',
    items: ['Cynefin', 'RAPID', 'OODA Loop', 'RACI', 'TEDIF'],
  },
  {
    label: 'Risk & Governance',
    color: '#ef4444', bg: 'rgba(239,68,68,0.09)', border: 'rgba(239,68,68,0.24)',
    items: ['Three Lines Model', 'Risk Matrix / Heat Map', 'Risk Process', 'NIST AI RMF / ISO 42001', 'ESG', 'Maturity Model (L1–L5)'],
  },
  {
    label: 'Finance & Investment',
    color: '#059669', bg: 'rgba(5,150,105,0.09)', border: 'rgba(5,150,105,0.24)',
    items: ['NPV · IRR · Payback', 'TCO (Total Cost of Ownership)', 'Sensitivity Analysis (Tornado)', 'DuPont · ROIC', 'Cost-Volume-Profit (CVP)', 'TBM (Technology Business Management)', 'FinOps'],
  },
  {
    label: 'Operations',
    color: '#f97316', bg: 'rgba(249,115,22,0.09)', border: 'rgba(249,115,22,0.24)',
    items: ['Theory of Constraints', 'ITIL Problem Management', '5 Whys', 'SRE Error Budget', "Queueing (M/M/1, Little's Law)"],
  },
  {
    label: 'Analytics Techniques',
    color: '#7c3aed', bg: 'rgba(124,58,237,0.09)', border: 'rgba(124,58,237,0.24)',
    items: ['Pareto (80/20)', 'Monte Carlo Simulation', 'Holt / Holt-Winters Forecasting', 'EWMA Anomaly Detection', 'PSI (Population Stability Index)', 'S-Curve Adoption', 'Glide Path · Progress · ETA', 'Event Correlation'],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1,   transition: { duration: 0.44, ease: [0.22, 0.61, 0.36, 1] } },
};

export default function FrameworksShowcase({ onFrameworks }) {
  const [activeCat, setActiveCat] = useState(null);

  const toggle = (label) => setActiveCat(prev => prev === label ? null : label);
  const displayCats = activeCat ? categories.filter(c => c.label === activeCat) : categories;
  const total = categories.reduce((s, c) => s + c.items.length, 0);

  // Double for seamless loop
  const loopCats = [...categories, ...categories];

  return (
    <section className={styles.section} aria-label="CTO360 Strategy and Decision Frameworks">

      {/* ── Header (contained) ── */}
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerText}>
            <div className={styles.eyebrow}>CTO360 · Framework Library</div>
            <h2 className={styles.title}>Strategy &amp; Decision Frameworks</h2>
            <p className={styles.sub}>{total} frameworks across {categories.length} domains — mapped to real CTO decisions</p>
          </div>
          {onFrameworks && (
            <button className={styles.cta} onClick={onFrameworks} aria-label="Explore all frameworks with diagrams">
              Explore all {total} with diagrams
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* ── Category marquee — full bleed ── */}
      <div className={styles.marqueeWrap} role="navigation" aria-label="Filter by category">
        <div className={styles.marqueeFade} aria-hidden="true" />
        <div className={styles.marqueeRow}>
          <div className={styles.marqueeTrack}>
            {loopCats.map((cat, i) => (
              <button
                key={i}
                className={`${styles.chip} ${activeCat === cat.label ? styles.chipActive : ''}`}
                style={{
                  '--cat':    cat.color,
                  '--cat-bg': activeCat === cat.label ? cat.color      : cat.bg,
                  '--cat-bd': activeCat === cat.label ? cat.color      : cat.border,
                  color:      activeCat === cat.label ? '#fff'         : cat.color,
                }}
                onClick={() => toggle(cat.label)}
                aria-pressed={activeCat === cat.label}
              >
                <span className={styles.chipDot} aria-hidden="true" />
                {cat.label}
                <span className={styles.chipCount}>{cat.items.length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={`${styles.marqueeFade} ${styles.marqueeFadeRight}`} aria-hidden="true" />
      </div>

      {/* ── Filter bar + grid (contained) ── */}
      <div className="container">
        {activeCat && (
          <div className={styles.filterBar}>
            <span className={styles.filterLabel}>
              Showing <strong style={{ color: categories.find(c => c.label === activeCat)?.color }}>{activeCat}</strong>
            </span>
            <button className={styles.clearBtn} onClick={() => setActiveCat(null)}>
              Show all ×
            </button>
          </div>
        )}

        <motion.div
          key={activeCat ?? 'all'}
          className={styles.grid}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.01 }}
        >
          {displayCats.map(cat => (
            <motion.div
              key={cat.label}
              className={styles.card}
              variants={cardAnim}
              whileHover={{ y: -5, transition: { type: 'spring', stiffness: 380, damping: 18 } }}
              style={{ '--cat': cat.color }}
            >
              <div className={styles.cardHead}>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.catLabel}>{cat.label}</span>
                <span className={styles.count}>{cat.items.length}</span>
              </div>
              <ul className={styles.list}>
                {cat.items.map(item => (
                  <li key={item} className={styles.item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
