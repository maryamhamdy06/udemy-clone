import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedCourses from './components/FeaturedCourses';
import HowUdemyWorks from './components/HowUdemyWorks';
import TrustedCompanies from './components/TrustedCompanies';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Categories />
      <FeaturedCourses />
      <HowUdemyWorks />
      <TrustedCompanies />
    </div>
  );
}

export default App;