import React, { useState } from 'react';
import './SellModal.css';
import { X, PlusCircle, Image, MapPin, Tag, DollarSign, FileText, Loader2 } from 'lucide-react';
import axios from 'axios';

const API_BASE = "http://localhost:5000";

const SellModal = ({ onClose, onAddProduct, currentUser }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: 'Mobiles & Tablets',
    subcategory: '',
    price: '',
    city: 'Mumbai',
    state: 'Maharashtra',
    area: '',
    detail: '',
    image: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = [
    'Mobiles & Tablets',
    'Vehicles',
    'Electronics',
    'Property',
    'Home & Furniture',
    'Fashion & Beauty',
    'Services'
  ];

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.area || !formData.detail) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    const newAd = {
      name: formData.name,
      category: formData.category,
      subcategory: formData.subcategory || formData.category,
      price: Number(formData.price),
      city: formData.city,
      state: formData.state,
      area: formData.area,
      country: 'India',
      detail: formData.detail,
      image: formData.image || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
      seller: {
        name: currentUser?.fullName || "Verified Seller",
        verified: true,
        joined: "2026"
      },
      createdAt: new Date().toISOString()
    };

    try {
      // Try posting to API backend
      const res = await axios.post(`${API_BASE}/api/products/add`, newAd);
      if (res.data && res.data.product) {
        onAddProduct(res.data.product);
      } else {
        onAddProduct({ ...newAd, _id: `prod_${Date.now()}` });
      }
    } catch (err) {
      console.warn("Backend API not reachable or error; updating locally:", err.message);
      onAddProduct({ ...newAd, _id: `prod_${Date.now()}` });
    } finally {
      setLoading(false);
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="sell-modal-card" onClick={(e) => e.stopPropagation()}>
        
        <div className="sell-modal-header">
          <div className="header-title-box">
            <PlusCircle className="header-icon" size={24} />
            <h2>Post Free Ad</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {error && <div className="form-error-msg">{error}</div>}

        <form onSubmit={handleSubmit} className="sell-form">
          
          {/* Ad Title */}
          <div className="form-group">
            <label><Tag size={15} /> Ad Title *</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. iPhone 15 Pro Max 256GB with Box & Invoice"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            {/* Category */}
            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Subcategory */}
            <div className="form-group">
              <label>Subcategory / Brand</label>
              <input
                type="text"
                name="subcategory"
                placeholder="e.g. Mobile Phones, Cars"
                value={formData.subcategory}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            {/* Price */}
            <div className="form-group">
              <label><DollarSign size={15} /> Set Price (₹) *</label>
              <input
                type="number"
                name="price"
                placeholder="e.g. 45000"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            {/* City */}
            <div className="form-group">
              <label><MapPin size={15} /> City *</label>
              <select name="city" value={formData.city} onChange={handleChange}>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Area / Neighborhood */}
          <div className="form-group">
            <label>Neighborhood / Area *</label>
            <input
              type="text"
              name="area"
              placeholder="e.g. Bandra West, Indiranagar, Jubilee Hills"
              value={formData.area}
              onChange={handleChange}
              required
            />
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label><Image size={15} /> Photo URL (Optional)</label>
            <input
              type="url"
              name="image"
              placeholder="https://images.unsplash.com/photo-..."
              value={formData.image}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label><FileText size={15} /> Description *</label>
            <textarea
              name="detail"
              rows="4"
              placeholder="Describe what you are selling, condition, reason for selling..."
              value={formData.detail}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-submit-row">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="post-ad-btn" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="spinner-icon" size={18} /> Publishing Ad...
                </>
              ) : (
                'Post Now'
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default SellModal;
