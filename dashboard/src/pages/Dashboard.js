import React, { useState, useEffect } from 'react';
import { webhookAPI } from '../services/api';
import './Dashboard.css';

function Dashboard({ user }) {
  const [stats, setStats] = useState({
    totalMessages: 0,
    sentMessages: 0,
    failedMessages: 0,
    successRate: 0,
  });
  const [selectedEvent, setSelectedEvent] = useState('order');
  const [formData, setFormData] = useState({
    customerPhone: '',
    orderId: '',
    items: '',
    amount: '',
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Load stats from localStorage (in production, fetch from backend)
    const storedStats = localStorage.getItem('messageStats');
    if (storedStats) {
      setStats(JSON.parse(storedStats));
    }
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendEvent = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setSuccess('');

    try {
      const orderDetails = {};
      if (selectedEvent === 'order') {
        orderDetails.orderId = formData.orderId;
        orderDetails.items = formData.items;
      } else if (selectedEvent === 'payment') {
        orderDetails.paymentId = formData.orderId;
      } else if (selectedEvent === 'booking') {
        orderDetails.bookingId = formData.orderId;
        orderDetails.date = formData.items;
      }

      await webhookAPI.sendEvent(
        user.userId,
        selectedEvent,
        formData.customerPhone,
        orderDetails,
        parseFloat(formData.amount) || 0
      );

      // Update stats
      const updatedStats = {
        ...stats,
        totalMessages: stats.totalMessages + 1,
        sentMessages: stats.sentMessages + 1,
        successRate: Math.round(((stats.sentMessages + 1) / (stats.totalMessages + 1)) * 100),
      };
      setStats(updatedStats);
      localStorage.setItem('messageStats', JSON.stringify(updatedStats));

      setSuccess(`${selectedEvent.toUpperCase()} event sent successfully!`);
      setFormData({ customerPhone: '', orderId: '', items: '', amount: '' });
    } catch (err) {
      const updatedStats = {
        ...stats,
        totalMessages: stats.totalMessages + 1,
        failedMessages: stats.failedMessages + 1,
        successRate: Math.round((stats.sentMessages / (stats.totalMessages + 1)) * 100),
      };
      setStats(updatedStats);
      localStorage.setItem('messageStats', JSON.stringify(updatedStats));
      setError(err.response?.data?.message || 'Failed to send event');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome, {user?.email} 👋</h1>
        <p>Your WhatsApp Automation Dashboard</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📨</div>
          <div className="stat-content">
            <div className="stat-label">Total Messages</div>
            <div className="stat-value">{stats.totalMessages}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-label">Sent</div>
            <div className="stat-value">{stats.sentMessages}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <div className="stat-label">Failed</div>
            <div className="stat-value">{stats.failedMessages}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-label">Success Rate</div>
            <div className="stat-value">{stats.successRate}%</div>
          </div>
        </div>
      </div>

      <div className="send-event-section">
        <h2>Send Test Event</h2>
        <form onSubmit={handleSendEvent} className="send-event-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="eventType">Event Type</label>
            <select
              id="eventType"
              value={selectedEvent}
              onChange={(e) => setSelectedEvent(e.target.value)}
              className="select-field"
            >
              <option value="order">Order</option>
              <option value="payment">Payment</option>
              <option value="booking">Booking</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="customerPhone">Customer Phone (WhatsApp)</label>
            <input
              type="text"
              id="customerPhone"
              name="customerPhone"
              placeholder="919999999999"
              value={formData.customerPhone}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="orderId">
              {selectedEvent === 'order' ? 'Order ID' : selectedEvent === 'payment' ? 'Payment ID' : 'Booking ID'}
            </label>
            <input
              type="text"
              id="orderId"
              name="orderId"
              placeholder={selectedEvent === 'order' ? 'ORD123' : selectedEvent === 'payment' ? 'PAY123' : 'BK123'}
              value={formData.orderId}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="items">
              {selectedEvent === 'order' ? 'Items' : selectedEvent === 'payment' ? 'Method' : 'Date'}
            </label>
            <input
              type="text"
              id="items"
              name="items"
              placeholder={selectedEvent === 'order' ? 'Laptop, Mouse' : selectedEvent === 'payment' ? 'UPI' : '2026-05-15'}
              value={formData.items}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount (₹)</label>
            <input
              type="number"
              id="amount"
              name="amount"
              placeholder="500"
              value={formData.amount}
              onChange={handleFormChange}
              step="0.01"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={sending}>
            {sending ? 'Sending...' : 'Send WhatsApp Message'}
          </button>
        </form>
      </div>

      <div className="info-section">
        <h3>How It Works</h3>
        <ol>
          <li>Select an event type (Order, Payment, or Booking)</li>
          <li>Enter the customer's WhatsApp phone number</li>
          <li>Fill in the event details</li>
          <li>Click "Send WhatsApp Message"</li>
          <li>The system will automatically send a WhatsApp message to the customer</li>
        </ol>
      </div>
    </div>
  );
}

export default Dashboard;
