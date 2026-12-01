import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { VIDEO_CATEGORIES, VIDEOS } from '../data/videosData';
import { YOUTUBE_CHANNEL_URL } from '../data/siteData';

export default function YouTubePage() {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');

  useEffect(() => {
    document.title = 'YouTube Video Tutorials & Guides | All in 1 Accounting Solutions';
  }, []);

  const catCounts = useMemo(() => {
    const counts = { all: VIDEOS.length };
    for (const v of VIDEOS) {
      counts[v.cat] = (counts[v.cat] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIDEOS.filter((v) => {
      const matchesCat = activeCat === 'all' || v.cat === activeCat;
      if (!matchesCat) return false;
      if (!q) return true;
      return `${v.title} ${v.keywords} ${v.tag}`.toLowerCase().includes(q);
    });
  }, [query, activeCat]);

  return (
    <div className="subpage-shell">
      <PageHeader
        title="YouTube Video Tutorials & Guides"
        subtitle="Official video guides on GST compliance, ITR filing, TDS, EPFO KYC & DSC, Tally Prime setups and essential office tech tricks."
        actions={
          <>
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
            <a
              className="btn-ch"
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24">
                <path d="M23.5 6.2c-.3-.9-1-1.7-1.9-1.9C19.9 3.8 12 3.8 12 3.8s-7.9 0-9.6.5c-.9.2-1.6 1-1.9 1.9C0 8 0 12 0 12s0 4 .5 5.8c.3.9 1 1.7 1.9 1.9 1.7.5 9.6.5 9.6.5s7.9 0 9.6-.5c.9-.2 1.6-1 1.9-1.9.5-1.8.5-5.8.5-5.8s0-4-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z" />
              </svg>
              Subscribe / Visit Channel (@Allin-eg7mp)
            </a>
          </>
        }
      />

      <main className="subpage-main">
        <div className="sub-wrap">
          <div className="controls-card">
            <div className="search-row">
              <div className="search-input-wrap yt-search">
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
                  placeholder="Search 30 videos (e.g. GST, TDS, Tally, DSC, Excel)..."
                  aria-label="Search videos"
                />
              </div>
              <span className="video-count">
                {filteredVideos.length} Video{filteredVideos.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="chip-bar">
              {VIDEO_CATEGORIES.map((cat) => {
                const isActive = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={isActive ? 'chip active' : 'chip'}
                    onClick={() => setActiveCat(cat.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ytActiveChip"
                        className="chip-active-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>
                      {cat.label} ({catCounts[cat.id] || 0})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="yt-grid">
            <AnimatePresence mode="popLayout">
              {filteredVideos.length === 0 ? (
                <motion.div
                  key="empty-yt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="empty-state visible"
                >
                  <h3>No matching videos found</h3>
                  <p>Try searching with another keyword like GST, TDS, Tally, or Excel.</p>
                </motion.div>
              ) : (
                filteredVideos.map((vid, idx) => (
                  <motion.a
                    key={vid.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.26, delay: Math.min(idx * 0.02, 0.25) }}
                    whileHover={{ y: -4 }}
                    className="yt-card"
                    href={`https://www.youtube.com/watch?v=${vid.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="thumb">
                      <img
                        src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                        alt={vid.title}
                        loading="lazy"
                      />
                      <div className="play">
                        <span className="p-btn">
                          <svg viewBox="0 0 24 24">
                            <polygon points="8 5 19 12 8 19 8 5" fill="#fff" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="info">
                      <span className={`cat-tag ${vid.cat}`}>{vid.tag}</span>
                      <h3>{vid.title}</h3>
                      <span className="meta">
                        <svg viewBox="0 0 24 24">
                          <polygon points="8 5 19 12 8 19 8 5" />
                        </svg>
                        Watch Tutorial &rarr;
                      </span>
                    </div>
                  </motion.a>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className="subpage-footer">
        <div className="sub-wrap">
          &copy; 2026 All in 1 Accounting Solutions. <Link to="/">Main Website</Link> &bull;{' '}
          <Link to="/blog">Blog</Link> &bull; <Link to="/tools">GST Calculator</Link> &bull;{' '}
          <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            Official YouTube Channel
          </a>
        </div>
      </footer>
    </div>
  );
}
