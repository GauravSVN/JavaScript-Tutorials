import React, { useState } from 'react';
import '../styles/Dashboard.css';
import WorkoutTracker from '../components/WorkoutTracker';
import PerformanceChart from '../components/PerformanceChart';
import DailyRoutine from '../components/DailyRoutine';
import WorkoutTemplates from '../components/WorkoutTemplates';
import NutritionTracker from '../components/NutritionTracker';
import AdvancedAnalytics from '../components/AdvancedAnalytics';

function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('routine');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <svg className="header-logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="47" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
            <rect x="20" y="30" width="60" height="40" rx="4" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
            <circle cx="28" cy="42" r="6" fill="none" stroke="#ff006e" strokeWidth="1.5"/>
            <circle cx="72" cy="42" r="6" fill="none" stroke="#ff006e" strokeWidth="1.5"/>
            <rect x="23" y="48" width="54" height="13" fill="none" stroke="#00ff88" strokeWidth="1.5"/>
            <circle cx="50" cy="70" r="4" fill="#00ff88"/>
            <line x1="35" y1="70" x2="65" y2="70" stroke="#00ff88" strokeWidth="1.5"/>
          </svg>
          <h1 className="header-title">FITPULSE</h1>
        </div>
        <div className="header-right">
          <span className="user-name">👤 {user.name}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="dashboard-nav">
        <button
          className={`nav-btn ${activeTab === 'templates' ? 'active' : ''}`}
          onClick={() => setActiveTab('templates')}
        >
          🎯 Templates
        </button>
        <button
          className={`nav-btn ${activeTab === 'routine' ? 'active' : ''}`}
          onClick={() => setActiveTab('routine')}
        >
          📋 Routine
        </button>
        <button
          className={`nav-btn ${activeTab === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracker')}
        >
          💪 Tracker
        </button>
        <button
          className={`nav-btn ${activeTab === 'nutrition' ? 'active' : ''}`}
          onClick={() => setActiveTab('nutrition')}
        >
          🥗 Nutrition
        </button>
        <button
          className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          📈 Analytics
        </button>
      </div>

      <main className="dashboard-content">
        {activeTab === 'templates' && (
          <WorkoutTemplates onApplyTemplate={(template) => {
            alert(`Starting ${template.name}! Good luck! 💪`);
          }} />
        )}
        {activeTab === 'routine' && <DailyRoutine />}
        {activeTab === 'tracker' && <WorkoutTracker />}
        {activeTab === 'nutrition' && <NutritionTracker />}
        {activeTab === 'analytics' && <AdvancedAnalytics />}
      </main>
    </div>
  );
}

export default Dashboard;
