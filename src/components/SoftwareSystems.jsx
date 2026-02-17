import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './SoftwareSystems.css';

function SoftwareSystems() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section software-section" id="software" ref={ref}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
          <div className="section-tag">Software & Systems Section
</div>
          <h2 className="section-title">Software & <span className="gradient-text">Systems Development</span></h2>
          <p className="section-description">Transform paper-based chaos into streamlined digital systems with custom software solutions.</p>
        </motion.div>

        <motion.div className="transformation-showcase" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
          <motion.div className="showcase-before" initial={{ x: -50, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.4 }}>
            <h3>Before: Paper-Based</h3>
            <div className="paper-stack">
              <div className="paper-sheet">📄</div>
              <div className="paper-sheet">📄</div>
              <div className="paper-sheet">📄</div>
            </div>
            <p>Slow, error-prone, disorganized</p>
          </motion.div>

          <motion.div className="showcase-arrow" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.6 }}>→</motion.div>

          <motion.div className="showcase-after" initial={{ x: 50, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.5 }}>
            <h3>After: Digital Dashboard</h3>
            <div className="digital-dashboard">
              <div className="dashboard-widget">📊 Analytics</div>
              <div className="dashboard-widget">💼 Management</div>
              <div className="dashboard-widget">📈 Reports</div>
              <div className="dashboard-widget">🔔 Alerts</div>
            </div>
            <p>Fast, accurate, organized</p>
          </motion.div>
        </motion.div>

        <motion.div className="features-list" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }}>
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <span>Custom-built for your needs</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">☁️</span>
            <span>Cloud-based accessibility</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔒</span>
            <span>Enterprise-grade security</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📱</span>
            <span>Multi-platform support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SoftwareSystems;
