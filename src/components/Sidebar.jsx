import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SIDEBAR_NAV, CONTACT_PHONE, CONTACT_TEL, CONTACT_EMAIL } from '../data/siteData';
import { Icon } from './Icons';
import { smoothScrollToId } from '../utils/scroll';

export default function Sidebar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 960 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  const handleHashClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    smoothScrollToId(id);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="mobile-header">
        <a
          className="mobile-logo"
          href="#top"
          onClick={(e) => handleHashClick(e, 'top')}
        >
          All in 1
        </a>
        <div className="mobile-actions">
          <a className="mobile-call-btn" href={CONTACT_TEL}>
            <Icon name="phone" className="ic" style={{ width: 14, height: 14 }} />
            Call
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg className="ic" style={{ width: 20, height: 20 }} viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={mobileOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'}
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="aside-backdrop open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside id="sidebar" className={mobileOpen ? 'open' : ''}>
        <div className="brand-box">
          <a
            className="brand"
            href="#top"
            aria-label="All in 1, back to top"
            onClick={(e) => handleHashClick(e, 'top')}
          >
            <span className="b-name">All in 1</span>
            <span className="b-tag">Accounting Solutions</span>
            <span className="b-sub">Tax &amp; Corporate Advisors</span>
          </a>
        </div>

        <div className="helpline-card">
          <div className="helpline-status">
            <span className="status-dot" /> Advisors Available
          </div>
          <div className="helpline-num">{CONTACT_PHONE}</div>
          <a className="helpline-btn" href={CONTACT_TEL}>
            <Icon name="phone" className="ic" style={{ width: 14, height: 14 }} />
            Call Directly
          </a>
        </div>

        {/* Navigation Tabs strictly in required order */}
        <nav aria-label="Main Navigation">
          {SIDEBAR_NAV.map((item) => {
            if (item.type === 'route') {
              const cls = item.variant === 'yt' ? 'nav-yt' : item.variant === 'free' ? 'free' : '';
              const iconCls =
                item.variant === 'yt' ? 'ic ic-yt' : item.variant === 'free' ? 'ic ic-calc' : 'ic';
              const badgeCls =
                item.variant === 'yt'
                  ? 'nav-badge-yt'
                  : item.variant === 'free'
                    ? 'nav-badge-free'
                    : '';

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cls}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="nav-label">
                    <Icon name={item.icon} className={iconCls} />
                    {item.label}
                  </span>
                  {item.badge && <span className={badgeCls}>{item.badge}</span>}
                </Link>
              );
            }

            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? 'active' : ''}
                onClick={(e) => handleHashClick(e, item.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActivePill"
                    className="sidebar-active-bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-label" style={{ position: 'relative', zIndex: 1 }}>
                  <Icon name={item.icon} className="ic" />
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="side-foot">
          <div>
            <strong>All in 1 Accounting Solutions</strong>
          </div>
          <div>Delhi &bull; Mon–Sat, 10 am to 7 pm</div>
          <div style={{ marginTop: 4 }}>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </aside>
    </>
  );
}
