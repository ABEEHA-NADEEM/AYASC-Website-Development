import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./Navbar.css";

function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation links
  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "network", label: "Network" },
    { id: "automation", label: "Automation" },
    { id: "outsourcing", label: "Outsourcing" },
    { id: "sales", label: "Sales & Marketing" },
    { id: "software", label: "Software" },
    { id: "ai", label: "AI" },
    { id: "web", label: "Web" },
    { id: "app", label: "Apps" },
  ];

  const scrollToSection = (sectionId) => {
    // Close menu first
    setMenuOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const navbarHeight = 80; // Approximate navbar height
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - navbarHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 100);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">

        {/* Logo + Text */}
        <motion.div
          className="navbar-logo"
          onClick={() => scrollToSection("hero")}
        >
          <img
            src="/images/logo.png"
            alt="AYASC Logo"
            className="logo-image"
          />
          <span className="logo-text">AYASC</span>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${
                activeSection === link.id ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>

    
        <motion.button
          className="navbar-cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection("footer")}
        >
          Contact Us
        </motion.button>

        {/* Mobile Menu Toggle */}
        <div
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0 }}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`mobile-link ${
              activeSection === link.id ? "active" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(link.id);
            }}
          >
            {link.label}
          </a>
        ))}
      
        <a
          href="#footer"
          className="mobile-link mobile-cta"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("footer");
          }}
        >
          Contact Us
        </a>
      </motion.div>
    </motion.nav>
  );
}

export default Navbar;