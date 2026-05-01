import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navigation.css';

function Navigation({ user, onLogout }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          💬 WhatsApp Automation
        </Link>

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
            📊 Dashboard
          </Link>
          <Link to="/messages" className="nav-link" onClick={() => setMenuOpen(false)}>
            📨 Messages
          </Link>
          <Link to="/settings" className="nav-link" onClick={() => setMenuOpen(false)}>
            ⚙️ Settings
          </Link>
          <div className="nav-user">
            <span className="user-email">{user?.email}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
