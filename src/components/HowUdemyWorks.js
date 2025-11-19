import React from 'react';
import { howItWorks } from '../data/dummyData';

const HowUdemyWorks = () => {
  return (
    <section className="how-it-works">
      <div className="container">
        <h2 className="section-title">How learners like you are achieving their goals</h2>
        <div className="steps-grid">
          {howItWorks.map(step => (
            <div key={step.id} className="step-card">
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowUdemyWorks;