import React, { useState, useEffect } from 'react';
import './App.css';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('splash');
  const [user, setUser] = useState(null);
  const [splashFinished, setSplashFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashFinished(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const handleSplashComplete = () => {
    setCurrentPage('login');
  };

  return (
    <div className="app">
      {currentPage === 'splash' && !splashFinished && (
        <Splash onComplete={handleSplashComplete} />
      )}
      {currentPage === 'login' && splashFinished && (
        <Login onLogin={handleLogin} />
      )}
      {currentPage === 'dashboard' && user && (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
