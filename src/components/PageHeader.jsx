import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function PageHeader({
  badge,
  title,
  subtitle,
  backLabel = '← Back to Main Website',
  actions,
}) {
  return (
    <header className="subpage-header">
      <div className="sub-wrap">
        <div className="top-nav">
          <div className="logo-badge">
            <Link className="logo" to="/" aria-label="All in 1, back to home">
              All in 1
            </Link>
            <Link className="back-home" to="/">
              {backLabel}
            </Link>
          </div>
          {actions && <div className="header-actions">{actions}</div>}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="header-intro"
        >
          {badge && <span className="header-badge">{badge}</span>}
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </motion.div>
      </div>
    </header>
  );
}
