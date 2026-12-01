import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import { Icon } from '../components/Icons';
import { smoothScrollToId } from '../utils/scroll';
import {
  LIVE_NOTICE,
  SERVICE_PANELS,
  OFFICIAL_TOOLS,
  REGULATORY_UPDATES,
  DEADLINE_FILTERS,
  DEADLINES,
  FEATURED_VIDEOS,
  YOUTUBE_CHANNEL_URL,
  CONTACT_PHONE,
  CONTACT_TEL,
  CONTACT_WHATSAPP,
  CONTACT_EMAIL,
} from '../data/siteData';

const sectionReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const SECTION_IDS = [
  'itr',
  'gst',
  'tds',
  'epf',
  'audit',
  'reg',
  'tools',
  'updates',
  'deadlines',
  'youtube',
  'contact',
];

export default function HomePage() {
  const [deadlineFilter, setDeadlineFilter] = useState('all');
  const [activeSection, setActiveSection] = useState('itr');
  const location = useLocation();

  useEffect(() => {
    document.title = 'All in 1 Accounting Solutions | Tax, GST & Business Compliance';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => smoothScrollToId(targetId), 120);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const visibleDeadlines = useMemo(() => {
    if (deadlineFilter === 'all') return DEADLINES;
    const filtered = [];
    let pendingSep = null;
    for (const item of DEADLINES) {
      if (item.type === 'sep') {
        pendingSep = item;
        continue;
      }
      if (item.type === deadlineFilter) {
        if (pendingSep) {
          filtered.push(pendingSep);
          pendingSep = null;
        }
        filtered.push(item);
      }
    }
    return filtered;
  }, [deadlineFilter]);

  const handleInternalHash = (e, id) => {
    e.preventDefault();
    smoothScrollToId(id);
  };

  return (
    <div className="app">
      <Sidebar activeSection={activeSection} />

      <main id="top">
        {/* Live Regulatory Notice */}
        <motion.div
          className="notice"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <b>{LIVE_NOTICE.badge}</b>
          <span>{LIVE_NOTICE.text}</span>
        </motion.div>

        {/* Service Sections */}
        {SERVICE_PANELS.map((panel) => (
          <motion.section
            key={panel.id}
            className="panel"
            id={panel.id}
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <div className="panel-header">
              <div>
                <h2>{panel.title}</h2>
                <p className="desc">{panel.desc}</p>
              </div>
            </div>
            <div className="tiles">
              {panel.tiles.map((tile) => (
                <motion.a
                  key={tile.title}
                  className="t"
                  href="#contact"
                  onClick={(e) => handleInternalHash(e, 'contact')}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="ib">
                    <Icon name={tile.icon} className="ic" />
                  </span>
                  <b>{tile.title}</b>
                  <span className="t-sub">{tile.sub}</span>
                </motion.a>
              ))}
            </div>
          </motion.section>
        ))}

        {/* Section: Official Tax Tools */}
        <motion.section
          className="panel"
          id="tools"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <div className="panel-header">
            <div>
              <h2>Official Government Tax Tools</h2>
              <p className="desc">
                Direct shortcuts to authorized Income Tax &amp; GSTN official web utilities.
              </p>
            </div>
          </div>
          <div className="tiles">
            {OFFICIAL_TOOLS.map((tool) => (
              <motion.a
                key={tool.title}
                className="t"
                href={tool.href}
                target={tool.external === false ? undefined : '_blank'}
                rel={tool.external === false ? undefined : 'noopener noreferrer'}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="ib">
                  <Icon name={tool.icon} className="ic" />
                </span>
                <b>{tool.title}</b>
                <span className="govt-badge">{tool.badge}</span>
              </motion.a>
            ))}
          </div>
          <p className="small">
            Income tax tools open the official Income Tax e-Filing portal and GST tools open the GST
            portal.
          </p>
        </motion.section>

        {/* Section: Latest Updates */}
        <motion.section
          className="panel"
          id="updates"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          <div className="panel-header">
            <div>
              <h2>Latest Regulatory Updates</h2>
              <p className="desc">
                Income Tax, GST, TDS, EPF and ESI circulars. Last updated: 17 Nov 2026.
              </p>
            </div>
            <span className="live-pill">
              <span className="live-dot" />
              Live as of 17 Nov 2026
            </span>
          </div>

          <div className="ug">
            {REGULATORY_UPDATES.map((group) => (
              <div key={group.category}>
                <h3>
                  <Icon name={group.icon} className="ic" style={{ color: group.iconColor }} />
                  {group.category}
                </h3>
                <ul>
                  {group.items.map((item, idx) => (
                    <li key={idx}>
                      <time className={item.live ? 'live' : ''}>{item.date}</time>
                      {item.title && <b>{item.title} </b>}
                      {item.body}
                    </li>
                  ))}
                </ul>
                <div className="more">
                  <b>Read Official Sources</b>
                  {group.links.map((lnk) =>
                    lnk.external ? (
                      <a
                        key={lnk.label}
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {lnk.label}
                      </a>
                    ) : (
                      <Link key={lnk.label} to={lnk.to}>
                        {lnk.label}
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="small">
            For the very latest news, open the official pages:{' '}
            <a
              href="https://www.incometax.gov.in/iec/foportal/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Income Tax e-Filing portal
            </a>{' '}
            and{' '}
            <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer">
              GST portal
            </a>
            .
          </p>
        </motion.section>

        {/* Section: Deadlines */}
        <motion.section
          className="panel"
          id="deadlines"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          <div className="panel-header">
            <div>
              <h2>Important Deadlines: November 2026</h2>
              <p className="desc">
                Every GST, ITR, TDS, EPF and ESI due date this month. Dates apply to October 2026
                period unless stated.
              </p>
            </div>
          </div>

          <div className="flt" role="group" aria-label="Filter deadlines">
            {DEADLINE_FILTERS.map((f) => {
              const selected = deadlineFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  className={selected ? 'flt-btn active' : 'flt-btn'}
                  onClick={() => setDeadlineFilter(f.id)}
                >
                  {selected && (
                    <motion.span
                      layoutId="deadlineFilterPill"
                      className="flt-pill-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{f.label}</span>
                </button>
              );
            })}
          </div>

          <ul className="dl" id="dl-list">
            <AnimatePresence initial={false} mode="popLayout">
              {visibleDeadlines.map((dl) =>
                dl.type === 'sep' ? (
                  <motion.li
                    key={dl.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="sep"
                  >
                    {dl.label}
                  </motion.li>
                ) : (
                  <motion.li
                    key={dl.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: dl.passed ? 0.6 : 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className={dl.passed ? 'passed' : ''}
                  >
                    <span
                      className="d"
                      style={
                        dl.urgentColor
                          ? { borderColor: dl.urgentColor, color: dl.urgentColor }
                          : undefined
                      }
                    >
                      {dl.day}
                      <small>{dl.sub}</small>
                    </span>
                    <span>
                      <b>{dl.title}</b>
                      <span className={`tag tag-${dl.type}`}>{dl.tag}</span>
                      {dl.passed && <span className="badge-passed">Passed</span>}
                      {dl.dueBadge && (
                        <span
                          className="badge-due-now"
                          style={dl.urgentColor ? { background: dl.urgentColor } : undefined}
                        >
                          {dl.dueBadge}
                        </span>
                      )}
                      <br />
                      {dl.desc}
                    </span>
                  </motion.li>
                )
              )}
            </AnimatePresence>
          </ul>
          <p className="small">
            Dates can be extended and vary by case. 15 Nov is a Sunday, so file early. Sources:{' '}
            <a
              href="https://treelife.in/calendar/compliance-calendar-november-2026/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Treelife calendar
            </a>{' '}
            and{' '}
            <a
              href="https://taxgst.in/november-2026-tax-due-dates-calendar/"
              target="_blank"
              rel="noopener noreferrer"
            >
              TaxGST calendar
            </a>
            . We track these deadlines for every client.
          </p>
        </motion.section>

        {/* Section: YouTube Showcase */}
        <motion.section
          className="panel yt-section"
          id="youtube"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <div className="yt-box">
            <div>
              <h2>YouTube Videos &amp; Tutorials</h2>
              <p className="desc">
                30+ practical step-by-step video guides on GST, ITR, TDS, PF, Tally Prime and Tech
                tricks from our official channel.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link className="btn-primary" to="/youtube">
                Browse All 30 Videos &rarr;
              </Link>
              <a
                className="btn-yt"
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="8 5 19 12 8 19 8 5" fill="#fff" />
                </svg>
                Visit Channel (@Allin-eg7mp)
              </a>
            </div>
          </div>

          <div className="yt-preview-grid">
            {FEATURED_VIDEOS.map((vid) => (
              <motion.a
                key={vid.id}
                className="yt-prev-card"
                href={`https://www.youtube.com/watch?v=${vid.id}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
              >
                <div className="yt-prev-thumb">
                  <img
                    src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                    alt={vid.title}
                    loading="lazy"
                  />
                  <span className="yt-prev-play">
                    <svg viewBox="0 0 24 24">
                      <polygon points="8 5 19 12 8 19 8 5" fill="#fff" />
                    </svg>
                  </span>
                </div>
                <div className="yt-prev-info">
                  <b>{vid.title}</b>
                  <span>{vid.meta}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* Section: Contact Us */}
        <motion.section
          className="panel"
          id="contact"
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >
          <div className="panel-header">
            <div>
              <h2>Contact Our Team</h2>
              <p className="desc">
                Get in touch directly with our tax practitioners in Delhi. First consultation is
                free.
              </p>
            </div>
          </div>

          <div className="contact-grid">
            <motion.a
              className="contact-card"
              href={CONTACT_TEL}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="contact-icon">
                <Icon name="phone" className="ic" />
              </div>
              <div className="contact-info">
                <b>{CONTACT_PHONE}</b>
                <span>Call directly for urgent queries</span>
              </div>
            </motion.a>

            <motion.a
              className="contact-card"
              href={CONTACT_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="contact-icon" style={{ background: '#F0FDF4', color: '#16A34A' }}>
                <Icon name="whatsapp" style={{ width: 22, height: 22, fill: 'currentColor' }} />
              </div>
              <div className="contact-info">
                <b>WhatsApp Support</b>
                <span>Quick response on WhatsApp</span>
              </div>
            </motion.a>

            <motion.a
              className="contact-card"
              href={`mailto:${CONTACT_EMAIL}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="contact-icon">
                <Icon name="mail" className="ic" />
              </div>
              <div className="contact-info">
                <b>{CONTACT_EMAIL}</b>
                <span>Send documents &amp; inquiries</span>
              </div>
            </motion.a>

            <div className="contact-card">
              <div className="contact-icon">
                <Icon name="pin" className="ic" />
              </div>
              <div className="contact-info">
                <b>Delhi Office</b>
                <span>Serving clients across India</span>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Icon name="cal" className="ic" />
              </div>
              <div className="contact-info">
                <b>Mon&ndash;Sat, 10 am to 7 pm</b>
                <span>Working hours</span>
              </div>
            </div>
          </div>
          <p className="small" style={{ marginTop: 20 }}>
            <strong>Guarantee:</strong> First consultation is free of charge. We reply within one
            working day.
          </p>
        </motion.section>

        {/* Footer */}
        <footer className="footer-bar">
          <div>
            &copy; 2026 All in 1 Accounting Solutions. An independent firm, not part of the Income
            Tax Department or GSTN.
          </div>
          <div className="footer-links">
            <Link to="/tools">Free Tools</Link>
            <Link to="/youtube">YouTube</Link>
            <Link to="/blog">Blog</Link>
            <a href="#top" onClick={(e) => handleInternalHash(e, 'top')}>
              Back to top &uarr;
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
