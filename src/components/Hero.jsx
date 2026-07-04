import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="hero-tag-pulse"></span>
              Now accepting new projects
            </div>
            
            <h1 className="hero-title">
              Crafting Next-Gen <br />
              <span className="text-gradient">Digital Experiences</span>
            </h1>
            
            <p className="hero-description">
              We are a premium boutique digital agency. We blend bold design with robust full-stack engineering to build digital products that captivate users and accelerate growth.
            </p>
            
            <div className="hero-actions">
              <a href="#portfolio" className="btn btn-primary">
                View Our Work
                <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Let's Talk
              </a>
            </div>
            
            <div className="hero-stats">
              <div className="hero-stat-item">
                <h4>99%</h4>
                <p>Client Satisfaction</p>
              </div>
              <div className="hero-stat-item">
                <h4>150+</h4>
                <p>Digital Launches</p>
              </div>
              <div className="hero-stat-item">
                <h4>12+</h4>
                <p>Design Awards</p>
              </div>
            </div>
          </div>
          
          <div className="hero-graphic-container">
            <div className="hero-visual">
              <div className="hero-visual-inner">
                {/* Rotating Cyber Glow Rings */}
                <div className="hero-glow-ring"></div>
                <div className="hero-glow-ring-2"></div>
                <Sparkles size={72} className="text-gradient-cyan-purple" style={{ opacity: 0.85 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
