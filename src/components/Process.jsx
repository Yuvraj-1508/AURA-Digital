import React, { useState } from 'react';

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    description: "We dive deep into your industry to understand your goals, target audience, and current product landscape."
  },
  {
    num: "02",
    title: "Strategize",
    description: "Developing detailed user personas, navigation flows, tech stacks, and a clear project architecture plan."
  },
  {
    num: "03",
    title: "Craft",
    description: "Creating pixel-perfect high-fidelity designs, building modular React codebases, and polishing animations."
  },
  {
    num: "04",
    title: "Launch",
    description: "Testing performance, verifying responsiveness, deploying on secure servers, and handing over the keys."
  }
];

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">OUR METHODOLOGY</span>
          <h2 className="section-title">How we bring ideas to life</h2>
          <p className="section-description">
            A streamlined four-step design and engineering process designed to keep your project moving efficiently and transparently.
          </p>
        </div>

        <div className="process-stepper">
          {/* Timeline background track */}
          <div className="process-line">
            <div 
              className="process-line-active" 
              style={{ width: `${(activeIndex / (PROCESS_STEPS.length - 1)) * 100}%` }}
            ></div>
          </div>

          {PROCESS_STEPS.map((step, index) => (
            <div 
              key={index} 
              className={`process-step ${index <= activeIndex ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div className="process-number">
                {step.num}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
