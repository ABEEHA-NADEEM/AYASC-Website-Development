import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './SalesMarketing.css';

function SalesMarketing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section sales-section" id="sales" ref={ref}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
          <div className="section-tag">Sales & Marketing Section</div>
          <h2 className="section-title">Sales & <span className="gradient-text">Marketing Automation</span></h2>
          <p className="section-description">Powerful tools to generate leads, manage campaigns, and maximize ROI with data-driven insights.</p>
        </motion.div>

        <motion.div className="dashboard-preview" initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.3 }}>
          <div className="preview-header">Marketing Dashboard</div>
          <div className="preview-content">
            <div className="chart-container">
              <div className="chart-title">Campaign Performance</div>
              <div className="bar-chart">
                {[85, 65, 92, 78, 95].map((height, i) => (
                  <motion.div key={i} className="bar" initial={{ height: 0 }} animate={isInView ? { height: `${height}%` } : {}} transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}>
                    <span className="bar-value">{height}%</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="metrics-panel">
              <div className="metric-item">
                <span className="metric-title">Lead Generation</span>
                <span className="metric-value">+245%</span>
              </div>
              <div className="metric-item">
                <span className="metric-title">Conversion Rate</span>
                <span className="metric-value">32.8%</span>
              </div>
              <div className="metric-item">
                <span className="metric-title">ROI Growth</span>
                <span className="metric-value">+187%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default SalesMarketing;
