import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BusinessNetwork from './components/BusinessNetwork';
import Automation from './components/Automation';
import Outsourcing from './components/Outsourcing';
import SalesMarketing from './components/SalesMarketing';
import SoftwareSystems from './components/SoftwareSystems';
import AIDevelopment from './components/AIDevelopment';
import WebDevelopment from './components/WebDevelopment';
import AppDevelopment from './components/AppDevelopment';
import Footer from './components/Footer';

function SimulatorCoreEngine() {
  const [activeSection, setActiveSection] = useState('hero');

  // Track active section for navigation highlighting!!
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.section');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Background animated orbs for depth!! */}
      <div className="bg-orb" style={{
        width: '600px',
        height: '600px',
        background: '#00d9ff',
        top: '10%',
        left: '-10%'
      }} />
      <div className="bg-orb" style={{
        width: '800px',
        height: '800px',
        background: '#7b61ff',
        top: '50%',
        right: '-15%'
      }} />
      <div className="bg-orb" style={{
        width: '500px',
        height: '500px',
        background: '#ff006e',
        bottom: '10%',
        left: '20%'
      }} />

      <Navbar activeSection={activeSection} />
      
      <Hero />
      <BusinessNetwork />
      <Automation />
      <Outsourcing />
      <SalesMarketing />
      <SoftwareSystems />
      <AIDevelopment />
      <WebDevelopment />
      <AppDevelopment />
      <Footer />
    </div>
  );
}

export default SimulatorCoreEngine;
