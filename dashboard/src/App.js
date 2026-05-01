import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';
import Settings from './pages/Settings';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      setUser(JSON.parse(localStorage.getItem('user')));
    }
  }, []);

  const handleLogin = (token, userData) => {
    setToken(token);
    setUser(userData);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="app">
        {token && <Navigation user={user} onLogout={handleLogout} />}
        <main className={`main-content ${token ? 'with-nav' : ''}`}>
          <Routes>
            <Route 
              path="/login" 
              element={token ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
            />
            <Route 
              path="/dashboard" 
              element={token ? <Dashboard user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/messages" 
              element={token ? <Messages token={token} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/settings" 
              element={token ? <Settings user={user} token={token} /> : <Navigate to="/login" />} 
            />
            <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
