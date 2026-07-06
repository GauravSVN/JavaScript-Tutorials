import React from 'react';
import '../styles/PerformanceChart.css';

function PerformanceChart() {
  const performanceData = [
    { week: 'Week 1', weight: 200, reps: 6 },
    { week: 'Week 2', weight: 210, reps: 7 },
    { week: 'Week 3', weight: 215, reps: 8 },
    { week: 'Week 4', weight: 225, reps: 8 },
    { week: 'Week 5', weight: 235, reps: 9 },
    { week: 'Week 6', weight: 245, reps: 10 },
  ];

  const maxWeight = Math.max(...performanceData.map(d => d.weight));
  const maxReps = Math.max(...performanceData.map(d => d.reps));

  return (
    <div className="performance-section">
      <h2 className="section-title">Performance Metrics</h2>

      <div className="charts-container">
        <div className="chart-card">
          <h3 className="chart-title">Weight Progress (lbs)</h3>
          <div className="chart-bars">
            {performanceData.map((data, idx) => (
              <div key={idx} className="bar-wrapper">
                <div
                  className="bar"
                  style={{ height: `${(data.weight / maxWeight) * 250}px` }}
                >
                  <span className="bar-value">{data.weight}</span>
                </div>
                <span className="bar-label">{data.week}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">Reps Progress</h3>
          <div className="chart-bars">
            {performanceData.map((data, idx) => (
              <div key={idx} className="bar-wrapper">
                <div
                  className="bar rep-bar"
                  style={{ height: `${(data.reps / maxReps) * 250}px` }}
                >
                  <span className="bar-value">{data.reps}</span>
                </div>
                <span className="bar-label">{data.week}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4 className="stat-card-title">Current Max</h4>
          <p className="stat-card-value">{performanceData[performanceData.length - 1].weight} lbs</p>
          <p className="stat-card-subtitle">Bench Press</p>
        </div>
        <div className="stat-card">
          <h4 className="stat-card-title">Max Reps</h4>
          <p className="stat-card-value">{performanceData[performanceData.length - 1].reps}</p>
          <p className="stat-card-subtitle">Consecutive Reps</p>
        </div>
        <div className="stat-card">
          <h4 className="stat-card-title">Progress</h4>
          <p className="stat-card-value">+{performanceData[performanceData.length - 1].weight - performanceData[0].weight} lbs</p>
          <p className="stat-card-subtitle">Since Week 1</p>
        </div>
        <div className="stat-card">
          <h4 className="stat-card-title">Weeks Active</h4>
          <p className="stat-card-value">{performanceData.length}</p>
          <p className="stat-card-subtitle">Total Training</p>
        </div>
      </div>
    </div>
  );
}

export default PerformanceChart;
