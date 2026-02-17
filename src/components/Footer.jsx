import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <div className="container">
          <motion.div 
            className="footer-about"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
               <img
            src="/images/logo.png"
            alt="AYASC Logo"
            className="logo-image"
          />
  
              <span className="logo-text">AYASC</span>
            </div>
            <p className="footer-tagline">
              Empowering businesses through advanced intelligence, automation, and complete digital transformation.
            </p>
          </motion.div>

          <motion.div 
            className="footer-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="footer-column">
              <h3>Our Mission</h3>
              <p>To transform local businesses through innovative technology, automation, and AI-powered solutions that drive efficiency and growth.</p>
            </div>

            <div className="footer-column">
              <h3>Our Vision</h3>
              <p>To become the leading digital transformation partner, connecting and empowering businesses worldwide through cutting-edge technology.</p>
            </div>

            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#network">Business Network</a></li>
                <li><a href="#automation">Automation</a></li>
                <li><a href="#ai">AI Development</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Contact Us</h3>
              <ul className="footer-contact">
                <li>📧 info@ayasc.com</li>
                <li>📞 +92 333 1287493</li>
                <li>📍 ITVE, Pakistan</li>
              </ul>
            </div>
          </motion.div>

          <motion.div 
            className="footer-social"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3>Connect With Us</h3>
            <div className="social-links">
              <motion.a href="#" className="social-link" whileHover={{ scale: 1.1 }}>
                <span>LinkedIn</span>
              </motion.a>
              <motion.a href="#" className="social-link" whileHover={{ scale: 1.1 }}>
                <span>Twitter</span>
              </motion.a>
              <motion.a href="#" className="social-link" whileHover={{ scale: 1.1 }}>
                <span>Facebook</span>
              </motion.a>
              <motion.a href="#" className="social-link" whileHover={{ scale: 1.1 }}>
                <span>Instagram</span>
              </motion.a>
            </div>
          </motion.div>

          <div className="footer-bottom">
            <p>&copy; 2026 AYASC. All rights reserved. </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
