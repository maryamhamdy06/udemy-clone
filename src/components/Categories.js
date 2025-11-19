import React from 'react';
import { categories } from '../data/dummyData';

const Categories = () => {
  return (
    <section className="categories">
      <div className="container">
        <h2 className="section-title">Top categories</h2>
        <div className="categories-grid">
          {categories.map(category => (
            <div key={category.id} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-name">{category.name}</h3>
              <p className="category-subcategories">
                {category.subcategories.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;