import React from 'react';
import { featuredCourses } from '../data/dummyData';

const FeaturedCourses = () => {
  return (
    <section className="featured-courses">
      <div className="container">
        <h2 className="section-title">Featured courses</h2>
        <div className="courses-grid">
          {featuredCourses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-image">
                <img src={course.image} alt={course.title} />
                {course.badge && (
                  <span className="course-badge">{course.badge}</span>
                )}
              </div>
              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-instructor">{course.instructor}</p>
                <div className="course-rating">
                  <span className="rating-stars">★★★★★</span>
                  <span className="rating-value">{course.rating}</span>
                  <span className="rating-count">({course.students.toLocaleString()})</span>
                </div>
                <div className="course-price">
                  <span className="current-price">${course.price}</span>
                  <span className="original-price">${course.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;