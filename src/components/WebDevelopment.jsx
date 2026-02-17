import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './WebDevelopment.css';

function WebDevelopment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section web-section" id="web" ref={ref}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
          <div className="section-tag">Web Development Section</div>
          <h2 className="section-title">Modern <span className="gradient-text">Web Development</span></h2>
          <p className="section-description">Transform outdated websites into modern, interactive platforms that engage and convert.</p>
        </motion.div>

        <motion.div className="web-comparison" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
          <motion.div className="web-old" initial={{ x: -50, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.4 }}>
            <div className="browser-mockup old">
              <div className="browser-bar">
                <span className="browser-dot"></span>
                <span className="browser-dot"></span>
                <span className="browser-dot"></span>
              </div>
              <div className="browser-content old-site">
                <div className="old-header">OLD WEBSITE</div>
                <div className="old-text"></div>
                <div className="old-text short"></div>
                <div className="old-button">Click Here</div>
              </div>
            </div>
            <p className="label">Outdated Design</p>
          </motion.div>

          <motion.div className="transform-arrow" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.6 }}>
            <span>⚡</span>
          </motion.div>

          <motion.div className="web-new" initial={{ x: 50, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}} transition={{ delay: 0.5 }}>
            <div className="browser-mockup new">
              <div className="browser-bar">
                <span className="browser-dot"></span>
                <span className="browser-dot"></span>
                <span className="browser-dot"></span>
              </div>
              <div className="browser-content new-site">
                <div className="modern-hero">
                  <div className="hero-gradient"></div>
                  <div className="hero-text">MODERN PLATFORM</div>
                </div>
                <div className="modern-cards">
                  <div className="card"></div>
                  <div className="card"></div>
                  <div className="card"></div>
                </div>
              </div>
            </div>
            <p className="label">Interactive Platform</p>
          </motion.div>
        </motion.div>

        <motion.div className="web-tech" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }}>
          <h3>Technologies We Use</h3>
          <div className="tech-grid">
            <div className="tech-item">React</div>
            <div className="tech-item">Next.js</div>
            <div className="tech-item">Node.js</div>
            <div className="tech-item">TypeScript</div>
            <div className="tech-item">Tailwind</div>
            <div className="tech-item">GraphQL</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WebDevelopment;
