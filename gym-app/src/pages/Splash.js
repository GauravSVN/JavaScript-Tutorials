import React from 'react';
import '../styles/Splash.css';

function Splash({ onComplete }) {
  return (
    <div className="splash-container">
      <div className="splash-background">
        <div className="gym-background-image"></div>
      </div>
      <div className="splash-content">
        <div className="logo-wrapper">
          <svg className="gym-logo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="95" fill="none" stroke="#00ff88" strokeWidth="2"/>
            <rect x="40" y="60" width="120" height="80" rx="8" fill="none" stroke="#00ff88" strokeWidth="2"/>
            <circle cx="55" cy="80" r="12" fill="none" stroke="#ff006e" strokeWidth="2"/>
            <circle cx="145" cy="80" r="12" fill="none" stroke="#ff006e" strokeWidth="2"/>
            <rect x="45" y="95" width="110" height="25" fill="none" stroke="#00ff88" strokeWidth="2"/>
            <circle cx="100" cy="140" r="8" fill="#00ff88"/>
            <line x1="70" y1="140" x2="130" y2="140" stroke="#00ff88" strokeWidth="2"/>
          </svg>
        </div>
        <h1 className="splash-title">FITPULSE</h1>
        <p className="splash-subtitle">Your Personal Fitness Companion</p>
      </div>
    </div>
  );
}

export default Splash;
