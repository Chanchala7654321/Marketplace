import React from 'react';
import './CategoryBar.css';
import { Smartphone, Car, Tv, Home, Sofa, Shirt, Wrench, Grid } from 'lucide-react';

const CATEGORIES = [
  { id: 'All', label: 'All Categories', icon: Grid },
  { id: 'Mobiles & Tablets', label: 'Mobiles', icon: Smartphone },
  { id: 'Vehicles', label: 'Vehicles', icon: Car },
  { id: 'Electronics', label: 'Electronics', icon: Tv },
  { id: 'Property', label: 'Property', icon: Home },
  { id: 'Home & Furniture', label: 'Furniture', icon: Sofa },
  { id: 'Fashion & Beauty', label: 'Fashion', icon: Shirt },
  { id: 'Services', label: 'Services', icon: Wrench },
];


const CategoryBar = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="category-bar-section">
      <div className="category-container">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              className={`category-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-icon-wrapper">
                <Icon size={20} />
              </div>
              <span className="category-label">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBar;
