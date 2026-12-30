import { useEffect, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { motion, MotionConfig } from 'framer-motion';
import styles from './Hero.module.css';

const statConfigs = [
  { num: 14,   suffix: '+',  fmt: null,                    label: 'Years Experience' },
  { num: 1000, suffix: '+',  fmt: (n) => n >= 1000 ? '1,000' : String(n), label: 'Enterprise Users' },
  { num: 60,   suffix: '%',  fmt: null,                    label: 'Delivery Acceleration' },
  { num: 200,  suffix: '+',  fmt: null,                    label: 'Engineers Guided' },
];

function StatCounter({ num, suffix, fmt, label, delay }) {
  const [count, setCount] = useState(num);
  useEffect(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setCount(num); return; }
    setCount(0);
    const duration = 1800;
    let raf;
    const timer = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = p < 1 ? Math.floor(eased * num) : num;
        setCount(val);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, 700 + delay);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
  }, [num, delay]);
  const display = fmt ? fmt(count) : count;
  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>{display}{suffix}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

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
          <MotionConfig reducedMotion="user">
            <div className={styles.tagRow}>
              {tags.map((t, i) => (
                <motion.span
                  key={t}
                  className={styles.tag}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.05, transition: { type: 'spring', stiffness: 450, damping: 15 } }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </MotionConfig>

          <h1 className={styles.name}>
            <span className={styles.nameAccent}>Ramkumar P</span>
          </h1>

          <p className={styles.manifesto}>
            Engineering the <strong>intelligence layer of the enterprise</strong>: from RAG pipelines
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
            <figure className={styles.heroFigure}>
              <img
                src="/ramkumar-p-iim-lucknow-cto-programme-portrait-1.jpg"
                alt="Ramkumar P, Enterprise AI Architect, at IIM Lucknow Executive CTO Programme campus"
                className={styles.heroImg}
                width="1280"
                height="1280"
                loading="eager"
                fetchpriority="high"
              />
              <figcaption className={styles.heroCaption}>
                Ramkumar P: AI Architect and AI Researcher, Bangalore, India
              </figcaption>
            </figure>
            <div className={styles.badge1}>
              <span className={styles.badgeDot} />
              AI Architect · CSG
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
            {statConfigs.map((s, i) => (
              <StatCounter key={s.label} {...s} delay={i * 120} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
