import React from 'react';
import './ProductGrid.css';
import ProductCard from './ProductCard';
import { SlidersHorizontal, PackageSearch, RotateCcw } from 'lucide-react';

const ProductGrid = ({
  products,
  wishlist,
  onToggleWishlist,
  onClickProduct,
  selectedCategory,
  selectedCity,
  searchQuery,
  sortBy,
  onSortChange,
  showingWishlistOnly,
  onResetFilters
}) => {
  return (
    <section className="product-grid-section">
      <div className="grid-container">
        
        {/* Header Bar */}
        <div className="grid-header">
          <div className="grid-title-info">
            <h2 className="grid-heading">
              {showingWishlistOnly ? "My Wishlist" : (selectedCategory === 'All' ? "Fresh Recommendations" : selectedCategory)}
            </h2>
            <span className="results-count">
              {products.length} {products.length === 1 ? 'item' : 'items'} found
              {selectedCity !== 'All Cities' && ` in ${selectedCity}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
          </div>

          <div className="grid-controls">
            <div className="sort-wrapper">
              <SlidersHorizontal size={16} className="sort-icon" />
              <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
                <option value="newest">Sort: Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isWishlisted={wishlist.includes(product._id)}
                onToggleWishlist={onToggleWishlist}
                onClickProduct={onClickProduct}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon-circle">
              <PackageSearch size={40} className="empty-icon" />
            </div>
            <h3>No listings match your search</h3>
            <p>Try searching with a different keyword, clearing your city filter, or browsing all categories.</p>
            <button className="reset-filters-btn" onClick={onResetFilters}>
              <RotateCcw size={16} /> Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProductGrid;
