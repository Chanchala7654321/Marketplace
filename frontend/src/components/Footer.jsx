import React from 'react';
import './Footer.css';
import { Sparkles, Heart, Send, ShieldCheck, Zap, Headphones } from 'lucide-react';

const Footer = ({ onSelectCategory, onSelectCity }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      
      {/* Features strip */}
      <div className="footer-features-strip">
        <div className="feature-box">
          <Zap className="feature-icon" size={24} />
          <div>
            <h4>Instant Ad Posting</h4>
            <p>Post free ads in under 60 seconds</p>
          </div>
        </div>

        <div className="feature-box">
          <ShieldCheck className="feature-icon" size={24} />
          <div>
            <h4>Verified Buyers & Sellers</h4>
            <p>Chat securely with real community users</p>
          </div>
        </div>

        <div className="feature-box">
          <Headphones className="feature-icon" size={24} />
          <div>
            <h4>24/7 Dedicated Support</h4>
            <p>We are here to assist your local trades</p>
          </div>
        </div>
      </div>

      <div className="footer-main-container">
        <div className="footer-grid">
          
          {/* Brand Column */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <div className="logo-icon-bg">
                <Sparkles size={18} />
              </div>
              <span className="logo-text">
                Market<span className="logo-highlight">place</span>
              </span>
            </div>
            <p className="footer-desc">
              India's leading classifieds platform connecting millions of buyers and sellers for vehicles, mobile phones, electronics, real estate, furniture and local services.
            </p>
            <div className="newsletter-box">
              <input type="email" placeholder="Enter your email for daily deals..." />
              <button title="Subscribe"><Send size={16} /></button>
            </div>
          </div>

          {/* Popular Categories */}
          <div className="footer-col">
            <h3>POPULAR CATEGORIES</h3>
            <ul>
              <li onClick={() => onSelectCategory('Mobiles & Tablets')}>Mobiles & Tablets</li>
              <li onClick={() => onSelectCategory('Vehicles')}>Cars & Motorbikes</li>
              <li onClick={() => onSelectCategory('Electronics')}>Laptops & Electronics</li>
              <li onClick={() => onSelectCategory('Property')}>Real Estate & Flats</li>
              <li onClick={() => onSelectCategory('Home & Furniture')}>Furniture & Home Decor</li>
              <li onClick={() => onSelectCategory('Services')}>Local Services</li>
            </ul>
          </div>

          {/* Popular Cities */}
          <div className="footer-col">
            <h3>POPULAR CITIES</h3>
            <ul>
              <li onClick={() => onSelectCity('Mumbai')}>Mumbai</li>
              <li onClick={() => onSelectCity('Delhi')}>Delhi NCR</li>
              <li onClick={() => onSelectCity('Bangalore')}>Bangalore</li>
              <li onClick={() => onSelectCity('Hyderabad')}>Hyderabad</li>
              <li onClick={() => onSelectCity('Chennai')}>Chennai</li>
              <li onClick={() => onSelectCity('Pune')}>Pune</li>
            </ul>
          </div>

          {/* Quick Links / Help */}
          <div className="footer-col">
            <h3>HELP & SUPPORT</h3>
            <ul>
              <li>Help Center</li>
              <li>Safety Tips</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Contact Us</li>
              <li>Sitemap</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom-bar">
          <p>© {currentYear} Marketplace Inc. All rights reserved.</p>
          <p className="made-with-love">
            Crafted with <Heart size={14} className="heart-icon" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;