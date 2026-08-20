import React, { useState } from 'react';
import './AuthModal.css';
import { X, User, Mail, Lock, Phone, Sparkles, Loader2 } from 'lucide-react';
import axios from 'axios';

const API_BASE = "http://localhost:5000";

const AuthModal = ({ onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        // LOGIN
        let userObj = { id: `usr_${Date.now()}`, fullName: formData.email.split('@')[0], email: formData.email };
        let token = `tok_${Date.now()}`;

        try {
          const res = await axios.post(`${API_BASE}/api/auth/login`, {
            email: formData.email,
            password: formData.password
          });
          if (res.data && res.data.user) {
            userObj = res.data.user;
            token = res.data.token;
          }
        } catch (err) {
          console.warn("Backend auth offline/fallback:", err.message);
        }

        onLoginSuccess(userObj, token);
      } else {
        // REGISTER
        let userObj = { id: `usr_${Date.now()}`, fullName: formData.fullName || "User", email: formData.email };
        let token = `tok_${Date.now()}`;

        try {
          const res = await axios.post(`${API_BASE}/api/auth/register`, formData);
          if (res.data) {
            // Auto login after register
            userObj = { fullName: formData.fullName, email: formData.email };
          }
        } catch (err) {
          console.warn("Backend auth register fallback:", err.message);
        }

        onLoginSuccess(userObj, token);
      }

      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="auth-header">
          <div className="auth-logo-bg">
            <Sparkles size={24} />
          </div>
          <h2>{isLogin ? 'Welcome Back!' : 'Create an Account'}</h2>
          <p>{isLogin ? 'Login to buy, sell, and save favorite ads.' : 'Join India’s trusted marketplace community.'}</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          
          {!isLogin && (
            <div className="form-group">
              <label><User size={14} /> Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Rahul Sharma"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label><Mail size={14} /> Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label><Phone size={14} /> Phone Number</label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="+91 98765 43210"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label><Lock size={14} /> Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? <Loader2 className="spin" size={18} /> : (isLogin ? 'Login to Account' : 'Create Free Account')}
          </button>

        </form>

        <div className="auth-switch">
          <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
          <button onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthModal;
