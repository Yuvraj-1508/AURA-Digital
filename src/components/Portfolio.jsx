import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import aetherImg from '../assets/aether_dashboard.png';
import zenithImg from '../assets/zenith_fashion.png';
import solarisImg from '../assets/solaris_energy.png';
import novusImg from '../assets/novus_branding.png';

const PORTFOLIO_ITEMS = [
  {
    image: aetherImg,
    title: "Aether Dashboard",
    category: "SaaS & Web Application",
    link: "#"
  },
  {
    image: zenithImg,
    title: "Zenith Store",
    category: "Luxury E-Commerce",
    link: "#"
  },
  {
    image: solarisImg,
    title: "Solaris AI",
    category: "AI renewable Energy Portal",
    link: "#"
  },
  {
    image: novusImg,
    title: "Novus Brand Platform",
    category: "Branding & Digital Publication",
    link: "#"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">RECENT WORK</span>
          <h2 className="section-title">Case studies of our work</h2>
          <p className="section-description">
            Explore our curated projects showing how we merge premium aesthetics, user-centered layouts, and robust React development to create business value.
          </p>
        </div>

        <div className="portfolio-grid">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <div key={index} className="portfolio-item">
              <img src={item.image} alt={item.title} className="portfolio-img" />
              <div className="portfolio-overlay">
                <div className="portfolio-info">
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                </div>
                <a href={item.link} className="portfolio-link-icon" aria-label={`View details for ${item.title}`}>
                  <ArrowUpRight size={24} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
