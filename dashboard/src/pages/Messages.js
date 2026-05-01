import React, { useState, useEffect } from 'react';
import './Messages.css';

function Messages({ token }) {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading messages from backend
    setTimeout(() => {
      const sampleMessages = [
        {
          id: 1,
          phone: '919999999999',
          message: 'Thank you for your order! Order details: {orderId=ORD001, items=Laptop, Mouse} Amount: ₹50000',
          status: 'sent',
          createdAt: new Date(Date.now() - 2 * 60000),
          eventType: 'order',
        },
        {
          id: 2,
          phone: '918888888888',
          message: 'Payment received! Amount: ₹25000',
          status: 'sent',
          createdAt: new Date(Date.now() - 10 * 60000),
          eventType: 'payment',
        },
        {
          id: 3,
          phone: '917777777777',
          message: 'Booking confirmed! Details: {bookingId=BK001, date=2026-05-15, time=14:00}',
          status: 'sent',
          createdAt: new Date(Date.now() - 30 * 60000),
          eventType: 'booking',
        },
      ];
      setMessages(sampleMessages);
      setLoading(false);
    }, 500);
  }, []);

  const filteredMessages = filter === 'all' 
    ? messages 
    : messages.filter(m => m.eventType === filter || m.status === filter);

  const formatDate = (date) => {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="messages-page">
      <div className="messages-header">
        <h1>📨 Messages</h1>
        <p>View all sent WhatsApp messages</p>
      </div>

      <div className="messages-filter">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({messages.length})
        </button>
        <button
          className={`filter-btn ${filter === 'sent' ? 'active' : ''}`}
          onClick={() => setFilter('sent')}
        >
          ✅ Sent ({messages.filter(m => m.status === 'sent').length})
        </button>
        <button
          className={`filter-btn ${filter === 'failed' ? 'active' : ''}`}
          onClick={() => setFilter('failed')}
        >
          ❌ Failed ({messages.filter(m => m.status === 'failed').length})
        </button>
        <button
          className={`filter-btn ${filter === 'order' ? 'active' : ''}`}
          onClick={() => setFilter('order')}
        >
          📦 Orders ({messages.filter(m => m.eventType === 'order').length})
        </button>
        <button
          className={`filter-btn ${filter === 'payment' ? 'active' : ''}`}
          onClick={() => setFilter('payment')}
        >
          💰 Payments ({messages.filter(m => m.eventType === 'payment').length})
        </button>
        <button
          className={`filter-btn ${filter === 'booking' ? 'active' : ''}`}
          onClick={() => setFilter('booking')}
        >
          🎫 Bookings ({messages.filter(m => m.eventType === 'booking').length})
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading messages...</div>
      ) : filteredMessages.length === 0 ? (
        <div className="no-messages">
          <p>No messages found</p>
        </div>
      ) : (
        <div className="messages-list">
          {filteredMessages.map(msg => (
            <div key={msg.id} className={`message-card status-${msg.status}`}>
              <div className="message-header">
                <div className="message-phone">
                  <span className="event-badge">{msg.eventType.toUpperCase()}</span>
                  {msg.phone}
                </div>
                <div className={`message-status ${msg.status}`}>
                  {msg.status === 'sent' ? '✅ Sent' : '❌ Failed'}
                </div>
              </div>
              <div className="message-content">
                {msg.message}
              </div>
              <div className="message-footer">
                <span className="message-time">{formatDate(msg.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Messages;
