import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Code, Palette, Activity } from 'lucide-react';

const WORDS = [
  "Digital Experiences",
  "React Web Apps",
  "Premium Brands",
  "SaaS Interfaces"
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [fadeState, setFadeState] = useState('fade-in');

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeState('fade-out');
      
      const changeWordTimeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % WORDS.length);
        setFadeState('fade-in');
      }, 400); // Wait for fade-out to finish before changing word

      return () => clearTimeout(changeWordTimeout);
    }, 3200);

    return () => clearInterval(timer);
  }, []);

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
              <span className={`text-gradient hero-dynamic-word ${fadeState}`}>
                {WORDS[wordIndex]}
              </span>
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
            <div className="hero-mockup-wrapper">
              {/* Backglow element behind cards */}
              <div className="hero-mockup-glow"></div>
              
              {/* Card 1: UI Design System Mockup */}
              <div className="hero-mockup-card card-ui">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span className="dot dot-r"></span>
                    <span className="dot dot-y"></span>
                    <span className="dot dot-g"></span>
                  </div>
                  <span className="mockup-title">Design System</span>
                  <Palette size={14} className="text-gradient-cyan-purple" />
                </div>
                <div className="mockup-body">
                  <div className="ui-canvas-preview">
                    <div className="ui-swatches">
                      <span className="swatch c-primary"></span>
                      <span className="swatch c-secondary"></span>
                      <span className="swatch c-accent"></span>
                      <span className="swatch c-dark"></span>
                    </div>
                    <div className="ui-component-preview">
                      <div className="ui-skeleton-text short"></div>
                      <div className="ui-skeleton-text long"></div>
                      <div className="ui-slider-track">
                        <div className="ui-slider-thumb"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Code Editor Mockup */}
              <div className="hero-mockup-card card-code">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span className="dot dot-r"></span>
                    <span className="dot dot-y"></span>
                    <span className="dot dot-g"></span>
                  </div>
                  <span className="mockup-title">App.jsx</span>
                  <Code size={14} style={{ color: 'var(--secondary)' }} />
                </div>
                <div className="mockup-body code-editor">
                  <pre className="code-text">
                    <code>
<span className="code-keyword">import</span> React <span className="code-keyword">from</span> <span className="code-string">'react'</span>;
<br />
<span className="code-keyword">export default function</span> <span className="code-fn">App</span>() &#123;
<br />
&nbsp;&nbsp;<span className="code-keyword">return</span> (
<br />
&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="code-tag">AuraLayout</span>&gt;
<br />
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="code-tag">Hero</span> /&gt;
<br />
&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="code-tag">AuraLayout</span>&gt;
<br />
&nbsp;&nbsp;&nbsp;&nbsp;);
<br />
&#125;
                    </code>
                  </pre>
                </div>
              </div>

              {/* Card 3: Performance & Lighthouse Speed Mockup */}
              <div className="hero-mockup-card card-perf">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span className="dot dot-r"></span>
                    <span className="dot dot-y"></span>
                    <span className="dot dot-g"></span>
                  </div>
                  <span className="mockup-title">Analytics</span>
                  <Activity size={14} style={{ color: 'var(--accent)' }} />
                </div>
                <div className="mockup-body perf-body">
                  <div className="perf-score-section">
                    <div className="perf-score-circle">
                      <svg viewBox="0 0 36 36" className="circular-chart green">
                        <path className="circle-bg"
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path className="circle"
                          strokeDasharray="100, 100"
                          d="M18 2.0845
                            a 15.9155 15.9155 0 0 1 0 31.831
                            a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <text x="18" y="20.35" className="percentage">100</text>
                      </svg>
                    </div>
                    <div className="perf-meta">
                      <span className="perf-label">Performance</span>
                      <span className="perf-value">Blazing Fast</span>
                    </div>
                  </div>
                  <div className="perf-chart">
                    <div className="chart-bar h-40"></div>
                    <div className="chart-bar h-60"></div>
                    <div className="chart-bar h-80"></div>
                    <div className="chart-bar h-100"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
