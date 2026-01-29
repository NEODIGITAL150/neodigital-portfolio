import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <a href="#" className="logo">NEODIGITAL<span className="dot">.</span></a>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#systems" onClick={() => setIsOpen(false)}>Systems</a>
          <a href="#work" onClick={() => setIsOpen(false)}>Work</a>
          <a href="#process" onClick={() => setIsOpen(false)}>Process</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="https://wa.me/2348068015510?text=Hi%20NEODIGITAL%2C%20I%20want%20help%20with%20automation%2C%20CRM%2C%20and%20systems." className="cta-button" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>Message on WhatsApp</a>
        </div>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
