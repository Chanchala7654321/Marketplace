import React from 'react';
import './Hero.css';
import { Search, MapPin, Sparkles, ShieldCheck, Users, ShoppingBag } from "lucide-react";

const Hero = ({
  searchQuery,
  onSearchChange,
  selectedCity,
  onSelectCity,
  onSearchSubmit,
  onSelectTag
}) => {
  const popularSearches = ['iPhone', 'Car', 'Laptop', 'Apartment', 'Sofa', 'Job'];

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearchSubmit();
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-background-glow"></div>
      <div className="hero-grid-pattern"></div>
      
      <div className="hero-content-wrapper">
        <div className="hero-badge">
          <Sparkles size={14} className="badge-sparkle" />
          <span>India's Premium Classified Marketplace</span>
        </div>

        <h1 className="hero-title">
          Find Anything. <br />
          <span className="accent-text">Sell Everything.</span> <br />
          Near You.
        </h1>

        <p className="hero-subtitle">
          Buy & sell electronics, vehicles, real estate, furniture and local services directly with verified buyers & sellers in your city.
        </p>

        {/* Hero Search Box */}
        <div className="hero-search-box">
          <div className="hero-search-input">
            <Search size={20} className="search-box-icon" />
            <input 
              type="text" 
              placeholder="What are you looking to buy today?" 
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="hero-city-input">
            <MapPin size={18} className="city-box-icon" />
            <select 
              value={selectedCity} 
              onChange={(e) => onSelectCity(e.target.value)}
            >
              <option value="All Cities">All Cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Chennai">Chennai</option>
              <option value="Pune">Pune</option>
            </select>
          </div>

          <button className="hero-search-btn" onClick={onSearchSubmit}>
            <span>Search</span>
          </button>
        </div>

        {/* Popular Tags */}
        <div className="popular-tags-row">
          <span className="popular-label">Popular:</span>
          <div className="tags-container">
            {popularSearches.map((item) => (
              <button 
                key={item} 
                className="hero-tag-btn"
                onClick={() => onSelectTag(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="hero-trust-bar">
          <div className="trust-item">
            <ShoppingBag size={18} className="trust-icon" />
            <span><strong>18,000+</strong> Active Ads</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <Users size={18} className="trust-icon" />
            <span><strong>50,000+</strong> Local Users</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <ShieldCheck size={18} className="trust-icon" />
            <span><strong>100%</strong> Verified Sellers</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;