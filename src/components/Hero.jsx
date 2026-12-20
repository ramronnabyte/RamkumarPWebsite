import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const stats = [
  { value: '14+',   label: 'Years Experience' },
  { value: '1,000+',label: 'Enterprise Users' },
  { value: '60%',   label: 'Delivery Acceleration' },
  { value: '200+',  label: 'Engineers Guided' },
];

const tags = ['AI Architect', 'Enterprise Architect', 'Technology Strategist', 'DBA Candidate', 'PhD (AI) Researcher'];

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bgPattern} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>

        {/* ── Left: Text ── */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className={styles.tagRow}>
            {tags.map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>

          <h1 className={styles.name}>
            Ganapathi<br />
            <span className={styles.nameAccent}>Ramkumar</span><br />
            Palanivelu
          </h1>

          <p className={styles.manifesto}>
            Engineering the <strong>intelligence layer of the enterprise</strong> — from RAG pipelines
            and multi-agent systems to TOGAF-aligned cloud architectures that convert
            AI investments into measurable business value.
          </p>

          <div className={styles.vision}>
            <span className={styles.visionDot} />
            <span>
              <strong>10-Year Vision:</strong> Leading as Chief AI Architect and board-level
              technology strategist, shaping how enterprises navigate the AI transition.
            </span>
          </div>

          <div className={styles.memberships}>
            <span className={styles.memberLabel}>Member of</span>
            {['AAAI', 'IEEE', 'ACM'].map(org => (
              <span key={org} className={styles.memberBadge}>{org}</span>
            ))}
          </div>

          <div className={styles.actions}>
            <a href="#projects" className={`${styles.btn} ${styles.btnPrimary}`}>
              View Portfolio <ArrowRight size={15} />
            </a>
            <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}>
              <Mail size={15} /> Get In Touch
            </a>
          </div>
        </motion.div>

        {/* ── Right: IIM Hero Photo ── */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <div className={styles.heroImgWrap}>
            <img
              src="/hero-profile.png"
              alt="Ganapathi Ramkumar Palanivelu at IIM Lucknow"
              className={styles.heroImg}
            />
            <div className={styles.badge1}>
              <span className={styles.badgeDot} />
              Open to Opportunities
            </div>
            <div className={styles.badge2}>
              <strong>14+</strong> Yrs
            </div>
            <div className={styles.badge3}>
              IIM Lucknow · CTO Programme
            </div>
          </div>
        </motion.div>

      </div>

      {/* ── Stats bar ── */}
      <div className={styles.statsBar}>
        <div className="container">
          <div className={styles.stats}>
            {stats.map(s => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
