import React from 'react';
import './ProductCard.css';
import { Heart, MapPin, ShieldCheck } from 'lucide-react';

const DEFAULT_SVG_PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'><rect width='100%' height='100%' fill='%23131b2e'/><circle cx='300' cy='200' r='60' fill='%2300d2b5' opacity='0.2'/><path d='M270 170 h60 v60 h-60 z' stroke='%2300d2b5' stroke-width='4' fill='none'/><text x='50%' y='320' font-family='sans-serif' font-size='18' fill='%2394a3b8' text-anchor='middle'>Marketplace Listing</text></svg>";

const ProductCard = ({ product, isWishlisted, onToggleWishlist, onClickProduct }) => {
  const formatPrice = (price) => {
    if (!price && price !== 0) return "₹ --";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const timeAgo = (dateStr) => {
    if (!dateStr) return 'Recently';
    const date = new Date(dateStr);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <div className="product-card" onClick={() => onClickProduct(product)}>
      <div className="card-image-wrapper">
        <img
          src={product.image || DEFAULT_SVG_PLACEHOLDER}
          alt={product.name}
          onError={(e) => { 
            e.target.onerror = null;
            e.target.src = DEFAULT_SVG_PLACEHOLDER; 
          }}
          loading="lazy"
        />
        
        {product.featured && <span className="featured-badge">FEATURED</span>}
        
        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'liked' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={18} fill={isWishlisted ? "#ef4444" : "none"} stroke={isWishlisted ? "#ef4444" : "#ffffff"} />
        </button>

        <div className="card-image-gradient"></div>
        <span className="card-time">{timeAgo(product.createdAt)}</span>
      </div>

      <div className="card-content">
        <div className="card-price-row">
          <span className="card-price">{formatPrice(product.price)}</span>
          {product.seller?.verified && (
            <span className="verified-chip" title="Verified Seller">
              <ShieldCheck size={14} /> Verified
            </span>
          )}
        </div>

        <h3 className="card-title" title={product.name}>
          {product.name}
        </h3>

        <div className="card-meta">
          <div className="card-location">
            <MapPin size={14} className="pin-icon" />
            <span>{product.area ? `${product.area}, ${product.city}` : product.city || 'India'}</span>
          </div>
          <span className="card-category-tag">{product.category}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
