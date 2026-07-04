import React, { useState } from 'react';
import { Twitter, Linkedin, Github, Instagram, ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-logo-desc">
            <a href="#hero" className="logo">
              <span className="logo-dot"></span>
              AURA<span className="text-gradient-cyan-purple">Digital</span>
            </a>
            <p>
              Designing and building high-performance websites and digital products that elevate brands and accelerate conversions.
            </p>
          </div>

          <div className="footer-links">
            <h3>Agency</h3>
            <ul className="footer-menu">
              <li><a href="#hero" className="footer-link">Home</a></li>
              <li><a href="#services" className="footer-link">Services</a></li>
              <li><a href="#portfolio" className="footer-link">Work</a></li>
              <li><a href="#process" className="footer-link">Process</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Services</h3>
            <ul className="footer-menu">
              <li><a href="#services" className="footer-link">UI/UX Design</a></li>
              <li><a href="#services" className="footer-link">React Development</a></li>
              <li><a href="#services" className="footer-link">Brand Strategy</a></li>
              <li><a href="#services" className="footer-link">SEO Optimization</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h3>Newsletter</h3>
            <p>Subscribe to receive insights about design, engineering, and digital growth.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input" 
                required 
              />
              <button type="submit" className="newsletter-btn" aria-label="Subscribe to newsletter">
                {subscribed ? <Check size={18} /> : <ArrowRight size={18} />}
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AURA Digital. All rights reserved. Designed & Engineered with React.</p>
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <Twitter size={18} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
