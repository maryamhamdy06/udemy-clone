import React, { useState } from 'react';
import { navLinks, searchSuggestions } from '../data/dummyData';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <span className="logo-text">Udemy</span>
        </div>

        {/* Categories Dropdown */}
        <nav className="nav">
          <button className="nav-link categories-btn">
            Categories
          </button>
          
          {/* Navigation Links */}
          <div className="nav-links">
            {navLinks.map(link => (
              <a key={link.id} href={link.href} className="nav-link">
                {link.text}
              </a>
            ))}
          </div>
        </nav>

        {/* Search Bar */}
        <div className="search-container">
          <div className="search-bar">
            <button className="search-icon">🔍</button>
            <input
              type="text"
              placeholder="Search for anything"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
            {showSuggestions && searchQuery && (
              <div className="search-suggestions">
                {searchSuggestions
                  .filter(suggestion => 
                    suggestion.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((suggestion, index) => (
                    <div key={index} className="suggestion-item">
                      {suggestion}
                    </div>
                  ))
                }
              </div>
            )}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="header-actions">
          <button className="action-btn business-btn">Udemy Business</button>
          <button className="action-btn teach-btn">Teach on Udemy</button>
          <button className="action-btn cart-btn">🛒</button>
          <button className="action-btn login-btn">Log in</button>
          <button className="action-btn signup-btn">Sign up</button>
          <button className="action-btn language-btn">🌐</button>
        </div>
      </div>
    </header>
  );
};

export default Header;