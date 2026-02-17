import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  // Animation variants for staggered reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="section hero" id="hero">
      <div className="hero-background">
        {/* Animated grid pattern */}
        <div className="grid-pattern"></div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <br />
          <motion.h1 className="hero-title" variants={itemVariants}>
            Empowering Business Through
            <br />
            <span className="gradient-text">      Advanced Intelligence</span>
          </motion.h1>

          <motion.p className="hero-description" variants={itemVariants}>
            AYASC helps businesses grow by automating routine operations and
            optimizing systems with AI and custom software solutions.
          </motion.p>

          <motion.div className="hero-mission" variants={itemVariants}>
            <div className="mission-item">
              <div className="mission-icon">🔗</div>
              <span>Connect Local Businesses</span>
            </div>
            <div className="mission-item">
              <div className="mission-icon">⚡</div>
              <span>Automate Operations</span>
            </div>
            <div className="mission-item">
              <div className="mission-icon">📈</div>
              <span>Increase Profitability</span>
            </div>
            <div className="mission-item">
              <div className="mission-icon">🚀</div>
              <span>Complete Digital Transformation</span>
            </div>
          </motion.div>

          <motion.div className="hero-cta" variants={itemVariants}>
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Work With Us
            </motion.button>

            <motion.a
              href="#services"
              className="btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Services
            </motion.a>
          </motion.div>

        
            

        </motion.div>
      </div>
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="scroll-line"></div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}

export default Hero;