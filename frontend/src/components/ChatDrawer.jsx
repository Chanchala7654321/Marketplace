import React, { useState } from 'react';
import './ChatDrawer.css';
import { X, Send, ShieldCheck } from 'lucide-react';

const ChatDrawer = ({ onClose, product }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'seller',
      text: product 
        ? `Hello! Thank you for your interest in "${product.name}". How can I help you today?` 
        : 'Hello! Welcome to Marketplace Chat. Feel free to ask about any listing.',
      time: 'Just now'
    }
  ]);

  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: input,
      time: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate seller response
    setTimeout(() => {
      const replyMsg = {
        id: Date.now() + 1,
        sender: 'seller',
        text: 'Thanks for reaching out! Yes, this item is available and open to reasonable offers. Where are you located for pickup?',
        time: 'Just now'
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1000);
  };

  const sellerName = product?.seller?.name || 'Rahul Sharma';

  return (
    <div className="chat-drawer-overlay" onClick={onClose}>
      <div className="chat-drawer" onClick={(e) => e.stopPropagation()}>
        
        {/* Drawer Header */}
        <div className="chat-header">
          <div className="chat-user-info">
            <div className="chat-avatar">
              {sellerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="chat-name-row">
                <h3>{sellerName}</h3>
                <span className="online-badge">Online</span>
              </div>
              <p className="chat-item-name">{product?.name || 'General Inquiry'}</p>
            </div>
          </div>
          <button className="chat-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="safety-banner">
          <ShieldCheck size={16} /> Never transfer money in advance before verifying the item in person.
        </div>

        {/* Message Thread */}
        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message-bubble ${msg.sender}`}>
              <p className="message-text">{msg.text}</p>
              <span className="message-time">{msg.time}</span>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="suggestion-chips">
          <button onClick={() => setInput("Is the price negotiable?")}>Is price negotiable?</button>
          <button onClick={() => setInput("Is this item still available?")}>Still available?</button>
          <button onClick={() => setInput("Can I see more photos?")}>More photos?</button>
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSend} className="chat-input-area">
          <input
            type="text"
            placeholder="Type your message here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="send-btn">
            <Send size={16} />
          </button>
        </form>

      </div>
    </div>
  );
};

export default ChatDrawer;
