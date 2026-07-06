import React, { useState } from 'react';
import '../styles/Login.css';
import { signInUser, signUpUser } from '../config/supabase';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      setLoading(false);
      return;
    }

    setError('');

    try {
      let result;
      if (isSignUp) {
        result = await signUpUser(email, password);
      } else {
        result = await signInUser(email, password);
      }

      if (result.error) {
        setError(result.error.message);
      } else {
        onLogin({
          name: email.split('@')[0],
          email: email,
          id: result.data?.user?.id,
        });
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="gym-background-image"></div>
      </div>
      <div className="login-overlay"></div>
      <div className="login-card">
        <div className="login-logo">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="47" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
            <rect x="20" y="30" width="60" height="40" rx="4" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
            <circle cx="28" cy="42" r="6" fill="none" stroke="#ff006e" strokeWidth="1.5"/>
            <circle cx="72" cy="42" r="6" fill="none" stroke="#ff006e" strokeWidth="1.5"/>
            <rect x="23" y="48" width="54" height="13" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
            <circle cx="50" cy="70" r="4" fill="#00ff88"/>
            <line x1="35" y1="70" x2="65" y2="70" stroke="#00ff88" strokeWidth="1.5"/>
          </svg>
        </div>
        <h1 className="login-title">FITPULSE</h1>
        <p className="login-subtitle">{isSignUp ? 'Create Your Account' : 'Track. Train. Transform.'}</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="form-input"
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Loading...' : (isSignUp ? 'Create Account' : 'Sign In')}
          </button>
        </form>

        <p className="signup-text">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <span
            className="signup-link"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError('');
            }}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
