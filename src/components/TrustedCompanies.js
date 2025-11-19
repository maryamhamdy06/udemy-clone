import React from 'react';
import { trustedCompanies } from '../data/dummyData';

const TrustedCompanies = () => {
  return (
    <section className="trusted-companies">
      <div className="container">
        <h2 className="section-title">Trusted by companies of all sizes</h2>
        <div className="companies-grid">
          {trustedCompanies.map(company => (
            <div key={company.id} className="company-logo">
              <span className="company-icon">{company.logo}</span>
              <span className="company-name">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;