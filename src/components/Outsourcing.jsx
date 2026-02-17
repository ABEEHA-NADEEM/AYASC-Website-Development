import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Outsourcing.css';

function Outsourcing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section outsourcing-section" id="outsourcing" ref={ref}>
      <div className="container">
        <motion.div className="section-header" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
          <div className="section-tag">Outsourcing Section</div>
          <h2 className="section-title">Traditional vs <span className="gradient-text">AYASC-Managed</span></h2>
          <p className="section-description">See how AYASC transforms chaotic outsourcing into organized, efficient operations.</p>
        </motion.div>

        <motion.div className="comparison-container" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}>
          <div className="comparison-side traditional">
            <h3>Traditional Outsourcing</h3>
            <div className="comparison-items">
              <div className="comp-item negative">❌ Multiple scattered vendors</div>
              <div className="comp-item negative">❌ Poor communication</div>
              <div className="comp-item negative">❌ Quality inconsistency</div>
              <div className="comp-item negative">❌ Hidden costs</div>
              <div className="comp-item negative">❌ No centralized tracking</div>
            </div>
          </div>

          <div className="vs-divider">VS</div>

          <div className="comparison-side ayasc">
            <h3>AYASC-Managed</h3>
            <div className="comparison-items">
              <div className="comp-item positive">✅ Unified vendor platform</div>
              <div className="comp-item positive">✅ Real-time collaboration</div>
              <div className="comp-item positive">✅ Guaranteed quality standards</div>
              <div className="comp-item positive">✅ Transparent pricing</div>
              <div className="comp-item positive">✅ Complete project visibility</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Outsourcing;
