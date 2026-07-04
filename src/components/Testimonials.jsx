import React, { useState } from 'react';

const TESTIMONIALS_DATA = [
  {
    quote: "AURA Digital completely transformed our slow, outdated website into a stunning, blazing-fast React application. Our customer inquiries grew by 45% in just six weeks!",
    name: "Sarah Jenkins",
    role: "CMO at FinTech Inc.",
    initials: "SJ",
    gradient: "linear-gradient(135deg, var(--secondary), var(--primary))"
  },
  {
    quote: "Their eye for UI details is absolutely unmatched. They built a custom design system that perfectly represents our luxury brand, making our platform look incredibly premium.",
    name: "Julian Vancort",
    role: "Creative Director at Zenith Lifestyle",
    initials: "JV",
    gradient: "linear-gradient(135deg, var(--primary), var(--accent))"
  },
  {
    quote: "Working with them was a breath of fresh air. They kept us updated every week, and the engineering execution of our AI portal was flawless. Highly recommend them!",
    name: "Dr. Aris Vance",
    role: "Founder at Solaris Energy",
    initials: "AV",
    gradient: "linear-gradient(135deg, var(--accent), var(--secondary))"
  }
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">TESTIMONIALS</span>
          <h2 className="section-title">What our clients say</h2>
          <p className="section-description">
            Read stories from founders, directors, and marketing managers who have partnered with us to accelerate their digital growth.
          </p>
        </div>

        <div className="testimonials-slider">
          <div className="glass-card testimonial-card">
            <p className="testimonial-quote">
              "{TESTIMONIALS_DATA[active].quote}"
            </p>
            <div className="testimonial-client">
              <div 
                className="testimonial-avatar" 
                style={{ 
                  background: TESTIMONIALS_DATA[active].gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.2rem',
                  border: 'none'
                }}
              >
                {TESTIMONIALS_DATA[active].initials}
              </div>
              <div className="testimonial-info">
                <h4>{TESTIMONIALS_DATA[active].name}</h4>
                <p>{TESTIMONIALS_DATA[active].role}</p>
              </div>
            </div>
          </div>

          <div className="testimonial-nav">
            {TESTIMONIALS_DATA.map((_, index) => (
              <button 
                key={index} 
                className={`testimonial-dot ${active === index ? 'active' : ''}`}
                onClick={() => setActive(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
