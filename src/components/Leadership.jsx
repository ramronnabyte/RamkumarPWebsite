import { Target, MessageSquare, Clock, Handshake, TrendingUp, GitMerge } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './Leadership.module.css';

const pillars = [
  { num: '01', title: 'Architecture as Strategy', desc: 'Technology decisions are business decisions. Every architecture choice is framed in terms of capability, risk, cost, and time-to-value, not technical preference.' },
  { num: '02', title: 'Communication at Every Altitude', desc: 'From engineering sprint reviews to board-level strategy sessions, adapting the message and medium to the audience without losing technical fidelity.' },
  { num: '03', title: 'Build for Change, Not Forever', desc: 'Enterprise systems outlive their original requirements. Architecture must be modular, observable, and decoupled from any single technology bet.' },
  { num: '04', title: 'Cross-Functional Ownership', desc: 'Architecture succeeds when it is owned by the teams that build it. Leads through enablement, documentation, and coaching, not gatekeeping.' },
];

const approach = [
  { icon: Target,       color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)',  title: 'Outcome-Driven',     desc: 'Scopes every engagement around measurable business outcomes, not technology deliverables.' },
  { icon: MessageSquare,color: '#6366f1', bg: 'rgba(99,102,241,0.1)',  title: 'C-Suite Ready',      desc: 'Translates complex AI and cloud strategy into boardroom narratives and investment cases.' },
  { icon: Clock,        color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  title: 'Time-to-Market',     desc: 'Architects for delivery velocity through phased roadmaps, quick wins, and sustainable scale.' },
  { icon: Handshake,    color: '#10b981', bg: 'rgba(16,185,129,0.1)',  title: 'Vendor-Neutral',     desc: 'Platform-agnostic advisory, choosing capabilities over brand and applying rigorous build-vs-buy thinking.' },
  { icon: TrendingUp,   color: '#ec4899', bg: 'rgba(236,72,153,0.1)', title: 'Stakeholder Trust',   desc: 'Builds credibility through transparent communication, consistent delivery, and intellectual honesty.' },
  { icon: GitMerge,     color: '#1e3a5f', bg: 'rgba(30,58,95,0.1)',   title: 'Governance Champion', desc: 'Drives ARB participation, architecture standards, and CoE practices that scale beyond any single project.' },
];

export default function Leadership() {
  const ref = useScrollAnimation();

  return (
    <section className="section" id="leadership" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <span className="section-label">Leadership & Philosophy</span>
          <h2 className="section-title">Leading Through <span>Architecture</span></h2>
          <p className="section-sub">
            Technical depth without strategic breadth stalls at the team level. The most
            impactful architecture work happens at the intersection of engineering excellence
            and executive alignment.
          </p>
        </div>

        <div className={styles.inner}>
          <div className={styles.left}>
            <div className={styles.pillars}>
              {pillars.map(p => (
                <div key={p.num} className={`${styles.pillar} fade-left`}>
                  <span className={styles.pillarNum}>{p.num}</span>
                  <div>
                    <div className={styles.pillarTitle}>{p.title}</div>
                    <div className={styles.pillarDesc}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.right}>
            <div className={`${styles.quoteBlock} fade-right`}>
              <div className={styles.quoteIcon}>"</div>
              <p className={styles.quote}>
                The role of an enterprise architect is not to control technology decisions;
                it is to create the conditions where the right decisions can be made quickly,
                consistently, and in alignment with where the business is going.
              </p>
              <span className={styles.quoteAuthor}>— Ramkumar P</span>
            </div>

            <div className={styles.approach}>
              {approach.map(a => (
                <div key={a.title} className={`${styles.approachItem} fade-right`}>
                  <div className={styles.approachIcon} style={{ background: a.bg, color: a.color }}>
                    <a.icon size={15} />
                  </div>
                  <div>
                    <div className={styles.approachTitle}>{a.title}</div>
                    <div className={styles.approachDesc}>{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
