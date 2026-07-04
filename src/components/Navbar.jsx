import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#hero" className="logo" onClick={closeMenu}>
            <span className="logo-dot"></span>
            AURA<span className="text-gradient-cyan-purple">Digital</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="nav-menu">
            <li><a href="#hero" className="nav-link">Home</a></li>
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#portfolio" className="nav-link">Work</a></li>
            <li><a href="#process" className="nav-link">Process</a></li>
            <li><a href="#testimonials" className="nav-link">Reviews</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>

          <div className="nav-cta">
            <a href="#contact" className="btn btn-secondary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}>
              Let's Talk
              <Sparkles size={16} />
            </a>
          </div>

          {/* Mobile Hamburguer Menu */}
          <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-nav ${isOpen ? 'open' : ''}`}>
        <a href="#hero" className="mobile-nav-link" onClick={closeMenu}>Home</a>
        <a href="#services" className="mobile-nav-link" onClick={closeMenu}>Services</a>
        <a href="#portfolio" className="mobile-nav-link" onClick={closeMenu}>Work</a>
        <a href="#process" className="mobile-nav-link" onClick={closeMenu}>Process</a>
        <a href="#testimonials" className="mobile-nav-link" onClick={closeMenu}>Reviews</a>
        <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>Contact</a>
        <a href="#contact" className="btn btn-primary" onClick={closeMenu} style={{ marginTop: '1.5rem', width: '80%' }}>
          Let's Talk
          <Sparkles size={18} />
        </a>
      </div>
    </>
  );
}
