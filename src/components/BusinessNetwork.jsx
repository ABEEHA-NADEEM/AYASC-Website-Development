import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './BusinessNetwork.css';

function BusinessNetwork() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="section network-section" id="network" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">AYASC Business Network</div>
          <h2 className="section-title">
            <span className="gradient-text">AYASC Business Network</span>
            <br />
            Digital Infrastructure for Modern Business
          </h2>
          <p className="section-description">
            A unified ecosystem connecting businesses through verified profiles, 
            integrated CRM systems, and government-backed authentication.
          </p>
        </motion.div>

        <motion.div
          className="network-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Central dashboard mockup!! */}
          <motion.div className="central-dashboard" variants={itemVariants}>
            <div className="dashboard-frame">
              <div className="dashboard-header">
                <div className="header-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="header-title">Business Dashboard</div>
              </div>
              
              <div className="dashboard-body">
                <div className="dashboard-sidebar">
                  <div className="sidebar-item active">
                    <div className="item-icon">📊</div>
                    <span>Overview</span>
                  </div>
                  <div className="sidebar-item">
                    <div className="item-icon">👥</div>
                    <span>Network</span>
                  </div>
                  <div className="sidebar-item">
                    <div className="item-icon">💼</div>
                    <span>CRM</span>
                  </div>
                  <div className="sidebar-item">
                    <div className="item-icon">📈</div>
                    <span>Analytics</span>
                  </div>
                </div>
                
                <div className="dashboard-main">
                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-value">2,456</div>
                      <div className="stat-label">Connected Businesses</div>
                      <div className="stat-trend up">+12.5%</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value">98.5%</div>
                      <div className="stat-label">Verified Profiles</div>
                      <div className="stat-trend up">+2.3%</div>
                    </div>
                  </div>
                  
                  <div className="activity-feed">
                    <div className="feed-item">
                      <div className="feed-icon">✓</div>
                      <div className="feed-text">New business verified</div>
                    </div>
                    <div className="feed-item">
                      <div className="feed-icon">🔗</div>
                      <div className="feed-text">Connection established</div>
                    </div>
                    <div className="feed-item">
                      <div className="feed-icon">📄</div>
                      <div className="feed-text">Document synced</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

         
          <motion.div className="feature-grid" variants={containerVariants}>
            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">✅</div>
              <h3>Verified Profiles</h3>
              <p>Government-backed authentication ensures every business profile is legitimate and trustworthy.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">💼</div>
              <h3>Integrated CRM</h3>
              <p>Manage all customer relationships from a single, powerful dashboard with AI-powered insights.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">🏛️</div>
              <h3>Government Integration</h3>
              <p>Seamless connection with regulatory bodies for compliance and certification management.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">💬</div>
              <h3>Unified Communication</h3>
              <p>All business communications in one place - messages, calls, and video conferencing.</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default BusinessNetwork;