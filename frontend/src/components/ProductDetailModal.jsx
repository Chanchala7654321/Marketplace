import React from 'react';
import './ProductDetailModal.css';
import { X, Heart, MapPin, Calendar, ShieldCheck, MessageSquare, Phone, Share2, Tag } from 'lucide-react';

const ProductDetailModal = ({
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onOpenChat
}) => {
  if (!product) return null;

  const formatPrice = (price) => {
    if (!price && price !== 0) return "₹ --";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const defaultImage = "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="detail-modal-card" onClick={(e) => e.stopPropagation()}>
        
        {/* Close button */}
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="detail-grid">
          
          {/* Image Section */}
          <div className="detail-image-box">
            <img
              src={product.image || defaultImage}
              alt={product.name}
              onError={(e) => { e.target.src = defaultImage; }}
            />
            {product.featured && <span className="detail-featured-badge">FEATURED LISTING</span>}
          </div>

          {/* Details Section */}
          <div className="detail-content-box">
            
            <div className="detail-header-row">
              <span className="detail-category-badge">
                <Tag size={12} /> {product.category} {product.subcategory ? `• ${product.subcategory}` : ''}
              </span>

              <div className="detail-action-btns">
                <button
                  className={`detail-heart-btn ${isWishlisted ? 'liked' : ''}`}
                  onClick={() => onToggleWishlist(product)}
                >
                  <Heart size={18} fill={isWishlisted ? "#ef4444" : "none"} stroke={isWishlisted ? "#ef4444" : "currentColor"} />
                </button>
                <button className="detail-share-btn" onClick={() => alert('Link copied to clipboard!')}>
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <h1 className="detail-title">{product.name}</h1>
            <div className="detail-price-tag">{formatPrice(product.price)}</div>

            <div className="detail-location-bar">
              <MapPin size={16} className="detail-icon" />
              <span>{product.area ? `${product.area}, ` : ''}{product.city}, {product.state || product.country || 'India'}</span>
              <span className="bullet-sep">•</span>
              <Calendar size={16} className="detail-icon" />
              <span>Posted {new Date(product.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>

            <hr className="detail-divider" />

            {/* Description */}
            <div className="detail-section">
              <h3>Description</h3>
              <p className="detail-desc">{product.detail || "No description provided by the seller."}</p>
            </div>

            <hr className="detail-divider" />

            {/* Seller Box */}
            <div className="seller-card">
              <div className="seller-avatar">
                {(product.seller?.name || 'Seller').charAt(0).toUpperCase()}
              </div>
              <div className="seller-info">
                <div className="seller-name-row">
                  <h4>{product.seller?.name || "Verified Community Seller"}</h4>
                  {product.seller?.verified !== false && (
                    <span className="verified-badge">
                      <ShieldCheck size={14} /> Verified
                    </span>
                  )}
                </div>
                <p className="seller-subtext">Member since {product.seller?.joined || '2023'} • ⭐ 4.9 Rating</p>
              </div>
            </div>

            {/* Contact Action */}
            <div className="detail-cta-row">
              <button className="cta-chat-btn" onClick={() => { onClose(); onOpenChat(product); }}>
                <MessageSquare size={18} /> Chat with Seller
              </button>
              <button className="cta-call-btn" onClick={() => alert(`Seller Phone: +91 98765 43210`)}>
                <Phone size={18} /> View Number
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetailModal;
