import React from 'react';
import { Palette, Layers, Code2, TrendingUp, ChevronRight } from 'lucide-react';

const SERVICES_DATA = [
  {
    icon: <Palette size={28} />,
    title: "Brand Strategy & Identity",
    description: "Designing memorable identities that tell compelling stories, establish market presence, and foster long-term customer trust."
  },
  {
    icon: <Layers size={28} />,
    title: "Premium UI/UX Design",
    description: "Creating highly intuitive, visually stunning layouts and interactive prototypes centered completely around user behavior."
  },
  {
    icon: <Code2 size={28} />,
    title: "Full-Stack Development",
    description: "Building blazing-fast, secure, and responsive web applications utilizing cutting-edge tech stacks like React, Next.js, and Node."
  },
  {
    icon: <TrendingUp size={28} />,
    title: "SEO & Growth Marketing",
    description: "Maximizing visibility and digital growth with data-driven Search Engine Optimization, analytics tracking, and sales funnels."
  }
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">OUR CAPABILITIES</span>
          <h2 className="section-title">We build modern digital experiences</h2>
          <p className="section-description">
            From design to production, we deliver full-service creative and technological solutions that position your brand at the absolute forefront of your industry.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((service, index) => (
            <div key={index} className="glass-card service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">
                Learn more
                <ChevronRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
