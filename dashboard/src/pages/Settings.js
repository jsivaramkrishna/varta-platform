import React, { useState } from 'react';
import './Settings.css';

function Settings({ user, token }) {
  const [apiKey, setApiKey] = useState('sk_live_' + Math.random().toString(36).substr(2, 20));
  const [showApiKey, setShowApiKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [webhookUrl] = useState('https://api.railway.app/api/webhook/event/' + user?.userId);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyApiKey = () => copyToClipboard(apiKey);
  const copyWebhookUrl = () => copyToClipboard(webhookUrl);

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>⚙️ Settings</h1>
        <p>Manage your business account and API settings</p>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <h2>📋 Business Information</h2>
          <div className="setting-item">
            <label>Email</label>
            <input type="text" value={user?.email} disabled />
          </div>
          <div className="setting-item">
            <label>Business Name</label>
            <input type="text" value={user?.businessName || 'My Business'} disabled />
          </div>
          <div className="setting-item">
            <label>User ID</label>
            <div className="copy-field">
              <input type="text" value={user?.userId} disabled />
              <button className="copy-btn" onClick={() => copyToClipboard(user?.userId)}>
                📋 Copy
              </button>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h2>🔑 API Key</h2>
          <div className="setting-item">
            <label>Your API Key</label>
            <div className="api-key-container">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                disabled
                className="api-key-input"
              />
              <button
                className="toggle-btn"
                onClick={() => setShowApiKey(!showApiKey)}
                title={showApiKey ? 'Hide' : 'Show'}
              >
                {showApiKey ? '👁️' : '👁️‍🗨️'}
              </button>
              <button className="copy-btn" onClick={copyApiKey}>
                {copied ? '✅' : '📋'} {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
          <p className="hint">Use this API key to authenticate requests to the WhatsApp Automation API</p>
        </div>

        <div className="settings-card">
          <h2>🔗 Webhook URL</h2>
          <div className="setting-item">
            <label>Send events to this URL</label>
            <div className="copy-field">
              <input type="text" value={webhookUrl} disabled />
              <button className="copy-btn" onClick={copyWebhookUrl}>
                {copied ? '✅' : '📋'} {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
          <p className="hint">Configure your order system to POST events to this URL</p>
        </div>

        <div className="settings-card">
          <h2>📚 API Documentation</h2>
          <div className="api-docs">
            <h3>Webhook Event Format</h3>
            <pre className="code-block">{`{
  "eventType": "order|payment|booking",
  "customerPhone": "919999999999",
  "orderDetails": {
    "orderId": "ORD123",
    "items": "Product name",
    "amount": "1000"
  },
  "amount": 1000
}`}</pre>

            <h3>Example cURL Request</h3>
            <pre className="code-block">{`curl -X POST ${webhookUrl} \\
  -H "Content-Type: application/json" \\
  -d '{
    "eventType": "order",
    "customerPhone": "919999999999",
    "orderDetails": {"orderId": "ORD123"},
    "amount": 1000
  }'`}</pre>
          </div>
        </div>

        <div className="settings-card pricing">
          <h2>💰 Pricing</h2>
          <div className="pricing-info">
            <div className="price-item">
              <span className="price-label">Monthly Plan</span>
              <span className="price-value">₹950</span>
            </div>
            <div className="price-item">
              <span className="price-label">Per Message</span>
              <span className="price-value">₹0.5</span>
            </div>
            <div className="price-item">
              <span className="price-label">Free Messages/Month</span>
              <span className="price-value">1000</span>
            </div>
          </div>
          <button className="upgrade-btn">💳 Upgrade Plan</button>
        </div>

        <div className="settings-card support">
          <h2>🆘 Support</h2>
          <p>Need help? Contact our support team:</p>
          <ul className="support-links">
            <li>📧 Email: support@whatsapp-automation.com</li>
            <li>📞 Phone: +91-9876-543-210</li>
            <li>💬 WhatsApp: +91-9876-543-210</li>
            <li>📖 Documentation: <a href="#" target="_blank" rel="noopener noreferrer">docs.whatsapp-automation.com</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Settings;
