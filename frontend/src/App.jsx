import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import ProductGrid from './components/ProductGrid';
import ProductDetailModal from './components/ProductDetailModal';
import SellModal from './components/SellModal';
import AuthModal from './components/AuthModal';
import ChatDrawer from './components/ChatDrawer';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { MOCK_PRODUCTS } from './data/mockProducts';

const API_BASE = "http://localhost:5000";

function App() {
  // Main Data States
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  // User & Wishlist States
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('marketplace_wishlist');
      return saved ? JSON.parse(saved) : ['prod_1', 'prod_4'];
    } catch {
      return ['prod_1', 'prod_4'];
    }
  });
  const [showingWishlistOnly, setShowingWishlistOnly] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('marketplace_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // Modal States
  const [activeProductDetail, setActiveProductDetail] = useState(null);
  const [isSellOpen, setIsSellOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatProduct, setChatProduct] = useState(null);
  
  // Toast State
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('marketplace_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Fetch initial products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products/all`);
        if (Array.isArray(res.data) && res.data.length > 0) {
          setProducts(res.data);
        }
      } catch (err) {
        console.log("Backend offline or no DB products, using curated mock data.");
      }
    };
    fetchProducts();
  }, []);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Wishlist filter
      if (showingWishlistOnly && !wishlist.includes(item._id)) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      // City filter
      if (selectedCity !== 'All Cities' && item.city?.toLowerCase() !== selectedCity.toLowerCase()) {
        return false;
      }
      // Search term filter
      if (appliedSearch.trim()) {
        const query = appliedSearch.toLowerCase().trim();
        const matchTitle = item.name?.toLowerCase().includes(query);
        const matchDetail = item.detail?.toLowerCase().includes(query);
        const matchCategory = item.category?.toLowerCase().includes(query);
        const matchArea = item.area?.toLowerCase().includes(query);
        if (!matchTitle && !matchDetail && !matchCategory && !matchArea) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
      if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
      // Newest
      return new Date(b.createdAt || Date.now()) - new Date(a.createdAt || Date.now());
    });
  }, [products, selectedCategory, selectedCity, appliedSearch, sortBy, showingWishlistOnly, wishlist]);

  // Handlers
  const handleToggleWishlist = (product) => {
    const productId = product._id;
    if (wishlist.includes(productId)) {
      setWishlist(prev => prev.filter(id => id !== productId));
      showToast(`Removed "${product.name.slice(0, 25)}..." from wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, productId]);
      showToast(`Added "${product.name.slice(0, 25)}..." to wishlist`, 'success');
    }
  };

  const handleSearchSubmit = () => {
    setAppliedSearch(searchQuery);
    setShowingWishlistOnly(false);
  };

  const handleSelectTag = (tag) => {
    setSearchQuery(tag);
    setAppliedSearch(tag);
    setShowingWishlistOnly(false);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setShowingWishlistOnly(false);
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedCity('All Cities');
    setSearchQuery('');
    setAppliedSearch('');
    setShowingWishlistOnly(false);
  };

  const handleAddProduct = (newProduct) => {
    setProducts(prev => [newProduct, ...prev]);
    showToast(`Ad "${newProduct.name}" posted successfully!`, 'success');
  };

  const handleLoginSuccess = (user, token) => {
    setCurrentUser(user);
    localStorage.setItem('marketplace_user', JSON.stringify(user));
    if (token) localStorage.setItem('marketplace_token', token);
    showToast(`Welcome back, ${user.fullName || 'User'}!`, 'success');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('marketplace_user');
    localStorage.removeItem('marketplace_token');
    showToast('Logged out successfully', 'info');
  };

  const handleOpenChat = (product = null) => {
    setChatProduct(product);
    setIsChatOpen(true);
  };

  return (
    <div className="app-container">
      
      {/* Header */}
      <Header
        selectedCity={selectedCity}
        onSelectCity={handleCitySelect}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => { setShowingWishlistOnly(!showingWishlistOnly); }}
        onOpenChat={() => handleOpenChat(null)}
        onOpenSell={() => setIsSellOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Hero Banner (hidden when filtering wishlist) */}
      {!showingWishlistOnly && (
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCity={selectedCity}
          onSelectCity={handleCitySelect}
          onSearchSubmit={handleSearchSubmit}
          onSelectTag={handleSelectTag}
        />
      )}

      {/* Category Filter Bar */}
      {!showingWishlistOnly && (
        <CategoryBar
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />
      )}

      {/* Main Products Grid */}
      <ProductGrid
        products={filteredProducts}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onClickProduct={(prod) => setActiveProductDetail(prod)}
        selectedCategory={selectedCategory}
        selectedCity={selectedCity}
        searchQuery={appliedSearch}
        sortBy={sortBy}
        onSortChange={setSortBy}
        showingWishlistOnly={showingWishlistOnly}
        onResetFilters={handleResetFilters}
      />

      {/* Footer */}
      <Footer
        onSelectCategory={handleCategorySelect}
        onSelectCity={handleCitySelect}
      />

      {/* Modals & Drawers */}
      {activeProductDetail && (
        <ProductDetailModal
          product={activeProductDetail}
          onClose={() => setActiveProductDetail(null)}
          isWishlisted={wishlist.includes(activeProductDetail._id)}
          onToggleWishlist={handleToggleWishlist}
          onOpenChat={handleOpenChat}
        />
      )}

      {isSellOpen && (
        <SellModal
          onClose={() => setIsSellOpen(false)}
          onAddProduct={handleAddProduct}
          currentUser={currentUser}
        />
      )}

      {isAuthOpen && (
        <AuthModal
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {isChatOpen && (
        <ChatDrawer
          onClose={() => setIsChatOpen(false)}
          product={chatProduct}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}

export default App;
