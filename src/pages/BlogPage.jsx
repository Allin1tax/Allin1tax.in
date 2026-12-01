import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { BLOG_CATEGORIES, BLOG_ARTICLES } from '../data/blogData';
import { CONTACT_PHONE, CONTACT_TEL } from '../data/siteData';

export default function BlogPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    document.title = 'Tax, GST & Accounting Blog | All in 1 Accounting Solutions';
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: BLOG_ARTICLES.length };
    for (const art of BLOG_ARTICLES) {
      counts[art.cat] = (counts[art.cat] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((art) => {
      const matchesCat = activeCategory === 'all' || art.cat === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${art.title} ${art.desc} ${art.catLabel} ${art.highlights.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, activeCategory]);

  return (
    <div className="subpage-shell">
      <PageHeader
        title="Tax, GST & Accounting Insights Blog"
        subtitle="Practical guides, statutory notifications, tax calendar updates and compliance checklists authored by All in 1 Accounting Solutions."
        actions={
          <>
            <Link className="btn-action" to="/youtube">
              <svg style={{ width: 14, height: 14, fill: '#EF4444' }} viewBox="0 0 24 24">
                <polygon points="8 5 19 12 8 19 8 5" fill="currentColor" />
              </svg>
              YouTube Videos
            </Link>
            <Link className="btn-action" to="/tools">
              <svg
                style={{ width: 14, height: 14, stroke: 'currentColor', fill: 'none' }}
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <rect x="4" y="2" width="16" height="20" rx="2" />
                <line x1="8" y1="6" x2="16" y2="6" />
                <line x1="8" y1="10" x2="16" y2="10" />
                <line x1="8" y1="14" x2="16" y2="14" />
              </svg>
              Free Accounting Tools
            </Link>
            <a className="btn-action btn-hdr-primary" href={CONTACT_TEL}>
              <svg
                style={{ width: 14, height: 14, stroke: 'currentColor', fill: 'none' }}
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {CONTACT_PHONE}
            </a>
          </>
        }
      />

      <main className="subpage-main">
        <div className="sub-wrap">
          <div className="controls-card">
            <div className="search-row">
              <div className="search-input-wrap">
                <svg
                  className="search-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles (e.g. GST, ITR, TDS, PF, MCA, Tally)..."
                  aria-label="Search articles"
                />
              </div>
              <span className="article-count">
                {filteredArticles.length} Article{filteredArticles.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="chip-bar">
              {BLOG_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={isActive ? 'chip active' : 'chip'}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="blogActiveChip"
                        className="chip-active-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>
                      {cat.label} ({categoryCounts[cat.id] || 0})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="blog-grid">
            <AnimatePresence mode="popLayout">
              {filteredArticles.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="empty-state visible"
                >
                  <h3>No articles matched your search</h3>
                  <p>
                    Try searching for terms like &ldquo;GST&rdquo;, &ldquo;ITR&rdquo;, &ldquo;TDS&rdquo;,
                    &ldquo;PF&rdquo;, or select &ldquo;All Topics&rdquo;.
                  </p>
                </motion.div>
              ) : (
                filteredArticles.map((art, i) => (
                  <motion.article
                    key={art.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, delay: Math.min(i * 0.03, 0.2) }}
                    whileHover={{ y: -4 }}
                    className="blog-card"
                  >
                    <div className="card-top">
                      <span className={`cat-badge ${art.cat}`}>{art.catLabel}</span>
                      <span className="card-date">{art.date}</span>
                    </div>
                    <div className="card-body">
                      <h2 className="card-title">{art.title}</h2>
                      <p className="card-desc">{art.desc}</p>
                      <ul className="highlights">
                        {art.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="card-footer">
                      {art.primaryAction.type === 'external' ? (
                        <a
                          className="yt-link"
                          href={art.primaryAction.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg viewBox="0 0 24 24">
                            {art.primaryAction.isYoutube ? (
                              <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42c-.88.24-1.57.93-1.81 1.82A26.4 26.4 0 0 0 2 12c0 1.63.15 3.2.37 4.76.24.89.93 1.58 1.81 1.82 1.56.42 7.82.42 7.82.42s6.26 0 7.82-.42c.88-.24 1.57-.93 1.81-1.82.22-1.56.37-3.13.37-4.76 0-1.63-.15-3.2-.37-4.81zM9.75 15.02V8.98l5.85 3.02-5.85 3.02z" />
                            ) : (
                              <polygon points="5 3 19 12 5 21 5 3" />
                            )}
                          </svg>
                          {art.primaryAction.label}
                        </a>
                      ) : (
                        <Link className="yt-link" to={art.primaryAction.to}>
                          <svg viewBox="0 0 24 24">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                          {art.primaryAction.label}
                        </Link>
                      )}
                      <Link className="consult-link" to={art.secondaryAction.to}>
                        {art.secondaryAction.label}
                      </Link>
                    </div>
                  </motion.article>
                ))
              )}
            </AnimatePresence>
          </div>

          <motion.section
            className="cta-banner"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <h3>Need Help With Your Tax &amp; GST Compliance?</h3>
              <p>
                All in 1 Accounting Solutions assists MSMEs, traders, startups and professionals
                across India with accurate accounting, timely filing and complete audit
                representation.
              </p>
            </div>
            <div className="cta-btns">
              <Link className="btn-calc" to="/tools">
                Free GST Calculator &rarr;
              </Link>
              <a className="btn-call" href={CONTACT_TEL}>
                Call {CONTACT_PHONE}
              </a>
            </div>
          </motion.section>
        </div>
      </main>

      <footer className="subpage-footer">
        <div className="sub-wrap">
          &copy; 2026 All in 1 Accounting Solutions. <Link to="/">Main Website</Link> &bull;{' '}
          <Link to="/youtube">YouTube Tutorials</Link> &bull; <Link to="/tools">GST Calculator</Link>{' '}
          &bull; <a href={CONTACT_TEL}>Helpline: {CONTACT_PHONE}</a>
        </div>
      </footer>
    </div>
  );
}
