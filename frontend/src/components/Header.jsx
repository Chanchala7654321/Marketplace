import React, { useState } from 'react';
import './Header.css';
import { Search, Heart, MessageSquare, MapPin, ChevronDown, Plus, User, LogOut, Sparkles } from "lucide-react";

function Header({
  selectedCity,
  onSelectCity,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  wishlistCount,
  onOpenWishlist,
  onOpenChat,
  onOpenSell,
  onOpenAuth,
  currentUser,
  onLogout
}) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const cities = ['All Cities', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'];

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearchSubmit();
    }
  };

  return (
    <header className="navbar-wrapper">
      <div className="nav-container">
        
        {/* Logo */}
        <div className="nav-logo" onClick={() => { onSearchChange(''); onSelectCity('All Cities'); }}>
          <div className="logo-icon-bg">
            <Sparkles className="logo-sparkle" size={20} />
          </div>
          <span className="logo-text">
            Market<span className="logo-highlight">place</span>
          </span>
        </div>

        {/* Location Dropdown */}
        <div className="nav-location">
          <MapPin size={16} className="loc-icon" />
          <select 
            value={selectedCity} 
            onChange={(e) => onSelectCity(e.target.value)}
            className="location-select"
          >
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
          <ChevronDown size={14} className="dropdown-icon" />
        </div>

        {/* Main Search Input */}
        <div className="nav-search">
          <input
            type="text"
            placeholder="Search Cars, Mobiles, Apartments, Electronics..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={handleSearchKeyDown}
          />
          <button className="search-btn" onClick={onSearchSubmit} title="Search Marketplace">
            <Search size={18} />
          </button>
        </div>

        {/* Action Controls */}
        <div className="nav-right">
          
          {/* Wishlist Button */}
          <button className="nav-icon-btn" onClick={onOpenWishlist} title="View Saved Items">
            <Heart size={20} className={wishlistCount > 0 ? "active-heart" : ""} />
            <span className="icon-label">Wishlist</span>
            {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
          </button>

          {/* Chat Button */}
          <button className="nav-icon-btn" onClick={onOpenChat} title="Messages & Chat">
            <MessageSquare size={20} />
            <span className="icon-label">Chat</span>
            <span className="badge-dot"></span>
          </button>

          {/* User Auth / Profile */}
          {currentUser ? (
            <div className="user-profile-wrapper">
              <button 
                className="user-avatar-btn"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className="avatar-circle">
                  {currentUser.fullName ? currentUser.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="user-name">{currentUser.fullName.split(' ')[0]}</span>
              </button>

              {showProfileMenu && (
                <div className="profile-dropdown">
                  <div className="dropdown-header">
                    <p className="user-full-name">{currentUser.fullName}</p>
                    <p className="user-email-text">{currentUser.email}</p>
                  </div>
                  <hr className="dropdown-divider" />
                  <button className="dropdown-item" onClick={onOpenSell}>
                    <Plus size={16} /> Post New Listing
                  </button>
                  <button className="dropdown-item logout" onClick={() => { setShowProfileMenu(false); onLogout(); }}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="login-trigger-btn" onClick={onOpenAuth}>
              <User size={16} /> Login
            </button>
          )}

          {/* SELL Button */}
          <button className="sell-btn" onClick={onOpenSell}>
            <Plus size={18} strokeWidth={2.5} />
            <span>SELL</span>
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
