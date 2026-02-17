import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './AppDevelopment.css';

function AppDevelopment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section app-section" id="app" ref={ref}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
          <div className="section-tag">App Development Section</div>
          <h2 className="section-title"><span className="gradient-text">App Development</span></h2>
          <p className="section-description">Build powerful mobile apps, internal systems, and client-facing platforms that scale with your business.</p>
        </motion.div>

        <motion.div className="app-showcase" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
          <motion.div className="phone-mockup" initial={{ y: 50, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}} transition={{ delay: 0.4 }}>
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-screen">
                <div className="app-header">
                  <div className="app-logo">AYASC</div>
                  <div className="app-menu">☰</div>
                </div>
                <div className="app-content">
                  <div className="app-stat">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                      <span className="stat-title">Revenue</span>
                      <span className="stat-value">$124.5K</span>
                    </div>
                  </div>
                  <div className="app-stat">
                    <div className="stat-icon">👥</div>
                    <div className="stat-info">
                      <span className="stat-title">Users</span>
                      <span className="stat-value">2,456</span>
                    </div>
                  </div>
                  <div className="app-chart">
                    <div className="chart-bar" style={{height: '60%'}}></div>
                    <div className="chart-bar" style={{height: '80%'}}></div>
                    <div className="chart-bar" style={{height: '70%'}}></div>
                    <div className="chart-bar" style={{height: '90%'}}></div>
                    <div className="chart-bar" style={{height: '85%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className="app-types" initial={{ x: 50, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.5 }}>
            <div className="app-type">
              <div className="type-icon">📱</div>
              <h3>Mobile Apps</h3>
              <p>Native iOS and Android apps with seamless user experiences and offline capabilities.</p>
            </div>
            <div className="app-type">
              <div className="type-icon">🏢</div>
              <h3>Internal Systems</h3>
              <p>Custom business tools and dashboards for team collaboration and workflow management.</p>
            </div>
            <div className="app-type">
              <div className="type-icon">👤</div>
              <h3>Client Platforms</h3>
              <p>Customer-facing applications that enhance engagement and streamline service delivery.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default AppDevelopment;
