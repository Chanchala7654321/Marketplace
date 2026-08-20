import React, { useEffect } from 'react';
import './Toast.css';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className={`toast-container ${type}`}>
      {type === 'success' && <CheckCircle2 size={18} className="toast-icon" />}
      {type === 'error' && <AlertCircle size={18} className="toast-icon" />}
      {type === 'info' && <Info size={18} className="toast-icon" />}
      <span className="toast-text">{message}</span>
      <button className="toast-close" onClick={onClose}><X size={14} /></button>
    </div>
  );
};

export default Toast;
