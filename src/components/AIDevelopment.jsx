import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './AIDevelopment.css';

function AIDevelopment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section ai-section" id="ai" ref={ref}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
          <div className="section-tag">Artificial Intelligence</div>
          <h2 className="section-title"><span className="gradient-text">AI Development</span> & Integration</h2>
          <p className="section-description">Custom AI solutions, LLM systems, and intelligent automation workflows tailored to your business.</p>
        </motion.div>

        <motion.div className="ai-features" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
          <div className="ai-card">
            <div className="ai-icon">🤖</div>
            <h3>AI Tools</h3>
            <p>Intelligent automation tools that learn and adapt to your business processes for maximum efficiency.</p>
            <div className="ai-tags">
              <span className="tag">Machine Learning</span>
              <span className="tag">NLP</span>
              <span className="tag">Computer Vision</span>
            </div>
          </div>

          <div className="ai-card">
            <div className="ai-icon">🧠</div>
            <h3>Custom LLM Systems</h3>
            <p>Fine-tuned large language models designed specifically for your industry and use cases.</p>
            <div className="ai-tags">
              <span className="tag">GPT Integration</span>
              <span className="tag">Custom Training</span>
              <span className="tag">API Access</span>
            </div>
          </div>

          <div className="ai-card">
            <div className="ai-icon">⚙️</div>
            <h3>Automation Workflows</h3>
            <p>End-to-end process automation powered by AI decision-making and intelligent routing.</p>
            <div className="ai-tags">
              <span className="tag">Smart Routing</span>
              <span className="tag">Predictive Analysis</span>
              <span className="tag">Auto-scaling</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AIDevelopment;
