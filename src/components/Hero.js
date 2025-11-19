import React from 'react';
import { heroContent } from '../data/dummyData';

const Hero = () => {
  return (
    <section 
      className="hero"
      style={{ backgroundImage: `url(${heroContent.backgroundImage})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">{heroContent.title}</h1>
          <p className="hero-subtitle">{heroContent.subtitle}</p>
          <div className="hero-search">
            <input 
              type="text" 
              placeholder="What do you want to learn?"
              className="hero-search-input"
            />
            <button className="hero-search-btn">🔍</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;