import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';
import styles from './PhotoCarousel.module.css';

const items = [
  { type: 'img',   src: '/ramkumar-p-iim-lucknow-cto.jpg',   alt: 'Ramkumar P at IIM Lucknow Executive CTO Leadership Programme',       tag: 'IIM Lucknow',        caption: 'Executive CTO Leadership Programme · November 2026' },
  { type: 'img',   src: '/ramkumar-p-iim-lucknow-2.jpg',      alt: 'Ramkumar P at IIM Lucknow Executive Programme',                       tag: 'IIM Lucknow',        caption: 'Executive Programme · Lucknow, India' },
  { type: 'img',   src: '/ramkumar-p-iim-cto-group.jpg',      alt: 'CTO Programme cohort at IIM Lucknow including Ramkumar P',            tag: 'IIM Lucknow',        caption: 'CTO Programme Cohort · November 2026' },
  { type: 'img',   src: '/ramkumar-p-iim-cto-group-2.jpg',    alt: 'CTO Leadership Programme group photo at IIM Lucknow',                 tag: 'IIM Lucknow',        caption: 'Leadership Cohort · IIM Lucknow Executive Programme' },
  { type: 'img',   src: '/ramkumar-p-belfast-conference.jpg', alt: 'Ramkumar P at an international conference in Belfast, UK',             tag: 'Belfast, UK',        caption: 'International Technology Conference' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-2.jpg',       alt: 'Ramkumar P in Belfast, United Kingdom',                               tag: 'Belfast, UK',        caption: 'Technology Leadership Engagement · UK' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-3.jpg',       alt: 'Ramkumar P at a technology event in Belfast, UK',                     tag: 'Belfast, UK',        caption: 'International Engagement · Belfast' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-4.jpg',       alt: 'Ramkumar P in Belfast, UK — professional engagement',                 tag: 'Belfast, UK',        caption: 'Technology Conference · Belfast, UK' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-5.jpg',       alt: 'Ramkumar P at an event in Belfast, UK',                               tag: 'Belfast, UK',        caption: 'Professional Engagement · United Kingdom' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-6.jpg',       alt: 'Ramkumar P at a leadership forum in Belfast, UK',                     tag: 'Belfast, UK',        caption: 'Leadership Forum · Belfast, UK' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-7.jpg',       alt: 'Ramkumar P at an international conference in Belfast',                tag: 'Belfast, UK',        caption: 'International Conference · Belfast' },
  { type: 'img',   src: '/ramkumar-p-belfast-uk-11.jpg',      alt: 'Ramkumar P at a technology event in Belfast, United Kingdom',         tag: 'Belfast, UK',        caption: 'Technology Event · Belfast, United Kingdom' },
  { type: 'img',   src: '/ramkumar-p-pes-university.jpg',     alt: 'Ramkumar P at PES University, Bangalore',                             tag: 'PES University',     caption: 'M.Tech Data Science & Machine Learning · Bangalore' },
  { type: 'video', src: '/ramkumar-p-pes-university.mp4',     alt: 'Ramkumar P — PES University Bangalore',                               tag: 'PES University',     caption: 'M.Tech Research · Bangalore, India' },
  { type: 'img',   src: '/ramkumar-p-amazon-bangalore.jpg',   alt: 'Ramkumar P at Amazon offices, Bangalore',                             tag: 'Amazon · Bangalore', caption: 'Technology Leadership · Amazon · Bangalore, India' },
  { type: 'img',   src: '/ramkumar-p-sonata-software.jpg',    alt: 'Ramkumar P at Sonata Software',                                       tag: 'Sonata Software',    caption: 'Enterprise Architecture & Cloud Delivery' },
];

const N = items.length;

const variants = {
  enter: (d) => ({ x: d > 0 ? '100%' : '-100%' }),
  center: { x: 0 },
  exit:  (d) => ({ x: d > 0 ? '-100%' : '100%' }),
};

export default function PhotoCarousel() {
  const [idx, setIdx]   = useState(0);
  const [dir, setDir]   = useState(1);
  const ref             = useScrollAnimation();
  const paused          = useRef(false);
  const touchX          = useRef(null);
  const videoRef        = useRef(null);

  const go = useCallback((next) => {
    setDir(next >= idx ? 1 : -1);
    setIdx(next);
  }, [idx]);

  const prev = useCallback(() => go((idx - 1 + N) % N), [go, idx]);
  const next = useCallback(() => go((idx + 1) % N),     [go, idx]);

  // autoplay
  useEffect(() => {
    const t = setTimeout(() => {
      if (!paused.current) { setDir(1); setIdx(i => (i + 1) % N); }
    }, 5000);
    return () => clearTimeout(t);
  }, [idx]);

  // keyboard navigation
  useEffect(() => {
    const h = (e) => { if (e.key === 'ArrowLeft') prev(); else if (e.key === 'ArrowRight') next(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [prev, next]);

  const item = items[idx];

  return (
    <section className="section" id="moments" ref={ref}>
      <div className="container">

        <div className="fade-up">
          <span className="section-label">Gallery</span>
          <h2 className="section-title">Moments <span>in the Field</span></h2>
          <p className="section-sub">
            From IIM Lucknow and Belfast to Bangalore — a visual journal of professional milestones.
          </p>
        </div>

        <div
          className={`${styles.wrap} fade-up`}
          onMouseEnter={() => { paused.current = true; }}
          onMouseLeave={() => { paused.current = false; }}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (dx > 48) prev(); else if (dx < -48) next();
            touchX.current = null;
          }}
        >
          {/* Photo frame */}
          <div className={styles.frame}>
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.div
                key={idx}
                className={styles.slide}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
              >
                {item.type === 'video' ? (
                  <video
                    ref={videoRef}
                    src={item.src}
                    className={styles.media}
                    autoPlay muted loop playsInline
                    poster="/ramkumar-p-pes-university.jpg"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={styles.media}
                    draggable={false}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Arrows */}
            <button className={`${styles.arrow} ${styles.arrowL}`} onClick={prev} aria-label="Previous photo">
              <ChevronLeft size={18} strokeWidth={2.5} />
            </button>
            <button className={`${styles.arrow} ${styles.arrowR}`} onClick={next} aria-label="Next photo">
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>

            {/* Video badge */}
            {item.type === 'video' && (
              <span className={styles.videoBadge}>▶ Video</span>
            )}
          </div>

          {/* Caption row */}
          <div className={styles.captionRow}>
            <span className={styles.tag}>{item.tag}</span>
            <span className={styles.captionText}>{item.caption}</span>
            <span className={styles.counter}>{idx + 1} / {N}</span>
          </div>

          {/* Progress bar */}
          <div className={styles.progressTrack}>
            <div
              className={styles.progressBar}
              style={{ width: `${((idx + 1) / N) * 100}%` }}
            />
          </div>

          {/* Dot navigation */}
          <div className={styles.dots} role="tablist" aria-label="Photo navigation">
            {items.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === idx}
                aria-label={`Photo ${i + 1} of ${N}`}
                className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
