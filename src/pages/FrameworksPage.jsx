import { useState, useMemo, useRef, useEffect } from 'react';
import { FRAMEWORKS, CATEGORIES } from '../data/frameworks.js';
import FrameworkDiagram from '../components/FrameworkDiagram.jsx';
import styles from './FrameworksPage.module.css';

export default function FrameworksPage({ onBack }) {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(null);
  const searchRef = useRef(null);

  // SEO: route-specific title and canonical
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc  = document.querySelector('meta[name="description"]');
    const prevDesc  = metaDesc?.getAttribute('content');
    const canon     = document.querySelector('link[rel="canonical"]');
    const prevCanon = canon?.getAttribute('href');

    document.title = 'Ramkumar P: CTO360 Frameworks | 69 Enterprise AI Frameworks';
    metaDesc?.setAttribute('content', "Ramkumar P's CTO360 Framework Reference Library — 69 enterprise strategy, AI governance, decision-making, risk and operations frameworks with visual diagrams. Includes TEDIF, SWOT, Cynefin, NIST AI RMF and 65 more.");
    canon?.setAttribute('href', 'https://ramkumarp.in/frameworks');

    return () => {
      document.title = prevTitle;
      metaDesc?.setAttribute('content', prevDesc);
      canon?.setAttribute('href', prevCanon);
    };
  }, []);

  // keyboard shortcut: / to focus search
  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return FRAMEWORKS.filter(fw => {
      const matchCat = cat === 'all' || fw.cat === cat;
      const matchQ = !q || fw.name.toLowerCase().includes(q) || fw.desc.toLowerCase().includes(q) || fw.q.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [cat, query]);

  const catCounts = useMemo(() => {
    const counts = {};
    FRAMEWORKS.forEach(fw => { counts[fw.cat] = (counts[fw.cat] || 0) + 1; });
    return counts;
  }, []);

  const catColor = CATEGORIES.find(c => c.id === cat)?.color || '#0B1F44';

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="/" className={styles.backBtn} onClick={(e) => { e.preventDefault(); onBack(); }} aria-label="Back to main site">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>ramkumarp.in</span>
          </a>
          <div className={styles.headerCenter}>
            <div className={styles.headerBadge}>CTO360</div>
            <h1 className={styles.headerTitle}>Framework Reference Library by Ramkumar P</h1>
            <p className={styles.headerSub}>69 frameworks, techniques and concepts — each with a diagram, the core idea in plain words, and where CTO360 uses it</p>
          </div>
          <div className={styles.searchWrap}>
            <svg className={styles.searchIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M10 10L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input
              ref={searchRef}
              className={styles.searchInput}
              type="search"
              placeholder="Search frameworks…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Search frameworks"
            />
            <span className={styles.searchHint}>/</span>
          </div>
        </div>
      </header>

      {/* Category filter */}
      <nav className={styles.catNav} aria-label="Category filter">
        <div className={styles.catScroll}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              className={`${styles.catBtn} ${cat === c.id ? styles.catBtnActive : ''}`}
              style={cat === c.id ? { '--cat-color': c.color } : {}}
              onClick={() => { setCat(c.id); setExpanded(null); }}
            >
              {c.id === 'all'
                ? `All (${FRAMEWORKS.length})`
                : `${c.label} (${catCounts[c.id] || 0})`
              }
            </button>
          ))}
        </div>
      </nav>

      {/* Results count */}
      <div className={styles.resultsBar}>
        <span className={styles.resultsCount}>
          {filtered.length} framework{filtered.length !== 1 ? 's' : ''}
          {query && <> matching <strong>"{query}"</strong></>}
        </span>
        {(cat !== 'all' || query) && (
          <button className={styles.clearBtn} onClick={() => { setCat('all'); setQuery(''); }}>
            Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      <main className={styles.grid}>
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p>No frameworks match your search.</p>
            <button onClick={() => { setCat('all'); setQuery(''); }}>Clear filters</button>
          </div>
        )}
        {filtered.map(fw => {
          const catInfo = CATEGORIES.find(c => c.id === fw.cat);
          const isOpen = expanded === fw.id;
          return (
            <article
              key={fw.id}
              className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
              onClick={() => setExpanded(isOpen ? null : fw.id)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && setExpanded(isOpen ? null : fw.id)}
              aria-expanded={isOpen}
            >
              {/* Diagram area */}
              <div className={styles.diagram}>
                <FrameworkDiagram fw={fw} />
              </div>

              {/* Card content */}
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.catTag} style={{ '--cat-c': catInfo?.color || '#0B1F44' }}>
                    {catInfo?.label}
                  </span>
                  {fw.applied && (
                    <span className={styles.appliedTag} title={`Used in CTO360 — ${fw.applied}`}>
                      ✦ CTO360
                    </span>
                  )}
                </div>
                <h2 className={styles.cardName}>{fw.name}</h2>
                <p className={styles.cardDesc}>{fw.desc}</p>

                {/* Expandable detail */}
                {isOpen && (
                  <div className={styles.cardDetail}>
                    <div className={styles.questionBlock}>
                      <span className={styles.questionLabel}>Use it to answer:</span>
                      <span className={styles.questionText}>{fw.q}</span>
                    </div>
                    {fw.applied && (
                      <div className={styles.appliedBlock}>
                        <span className={styles.appliedLabel}>Applied in CTO360:</span>
                        <span className={styles.appliedText}>{fw.applied}</span>
                      </div>
                    )}
                  </div>
                )}

                <button className={styles.expandBtn} aria-label={isOpen ? 'Collapse' : 'Expand'}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}>
                    <path d="M2 5L7 10L12 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </article>
          );
        })}
      </main>

      <footer className={styles.footer}>
        <p>CTO360 · IIM Lucknow Executive Programme · Ramkumar P</p>
        <a href="/" className={styles.footerBack} onClick={(e) => { e.preventDefault(); onBack(); }}>← Back to ramkumarp.in</a>
      </footer>
    </div>
  );
}
