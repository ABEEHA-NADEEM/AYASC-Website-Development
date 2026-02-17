import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Automation.css';

function Automation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section automation-section" id="automation" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="section-tag">Automation Section
</div>
          <h2 className="section-title">
            From <span className="gradient-text">Manual</span> to <span className="gradient-text">Automated</span>
          </h2>
          <p className="section-description">
            AI-powered automation transforms tedious manual processes into seamless, 
            efficient operations that save time and reduce costs.
          </p>
        </motion.div>

        <motion.div className="automation-visual">
          {/* Before - Manual Operations!! */}
          <motion.div 
            className="process-card manual"
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="card-header">
              <span className="status-badge manual">Manual Process</span>
            </div>
            <div className="process-items">
              <div className="process-item">📄 Paper-based records</div>
              <div className="process-item">⏰ Time-consuming tasks</div>
              <div className="process-item">❌ Human errors</div>
              <div className="process-item">💰 High operational costs</div>
              <div className="process-item">📊 Limited insights</div>
            </div>
            <div className="metrics">
              <div className="metric">
                <span className="metric-label">Efficiency</span>
                <div className="metric-bar">
                  <div className="metric-fill low" style={{width: '30%'}}></div>
                </div>
              </div>
              <div className="metric">
                <span className="metric-label">Cost</span>
                <div className="metric-bar">
                  <div className="metric-fill high" style={{width: '85%'}}></div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="transformation-arrow"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <div className="arrow-circle">
              <span>AI</span>
            </div>
            <svg width="60" height="20" viewBox="0 0 60 20">
              <motion.path
                d="M 0 10 L 50 10 L 45 5 M 50 10 L 45 15"
                stroke="#00d9ff"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : {}}
                transition={{ delay: 0.7, duration: 0.8 }}
              />
            </svg>
          </motion.div>

          {/* After - Automated Operations!! */}
          <motion.div 
            className="process-card automated"
            initial={{ x: 100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div className="card-header">
              <span className="status-badge automated">Automated Process</span>
            </div>
            <div className="process-items">
              <div className="process-item">✅ Digital workflows</div>
              <div className="process-item">⚡ Instant processing</div>
              <div className="process-item">🎯 99.9% accuracy</div>
              <div className="process-item">💚 60% cost reduction</div>
              <div className="process-item">📈 Real-time analytics</div>
            </div>
            <div className="metrics">
              <div className="metric">
                <span className="metric-label">Efficiency</span>
                <div className="metric-bar">
                  <div className="metric-fill high" style={{width: '95%'}}></div>
                </div>
              </div>
              <div className="metric">
                <span className="metric-label">Cost</span>
                <div className="metric-bar">
                  <div className="metric-fill low" style={{width: '25%'}}></div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="benefits-grid"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Cost Reduction</h3>
            <p>Reduce operational costs by up to 60% through intelligent automation.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Efficiency Increase</h3>
            <p>Process tasks 10x faster with AI-powered workflow automation.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">📈</div>
            <h3>Profitability Growth</h3>
            <p>Boost profit margins with optimized resource allocation and reduced waste.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Automation;
