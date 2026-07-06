import React from 'react';
import '../styles/AdvancedAnalytics.css';

function AdvancedAnalytics() {
  const weeklyData = [
    { week: 'Week 1', workouts: 3, totalVolume: 8500, avgIntensity: 65 },
    { week: 'Week 2', workouts: 4, totalVolume: 9200, avgIntensity: 70 },
    { week: 'Week 3', workouts: 4, totalVolume: 10100, avgIntensity: 75 },
    { week: 'Week 4', workouts: 5, totalVolume: 11500, avgIntensity: 80 },
    { week: 'Week 5', workouts: 5, totalVolume: 12800, avgIntensity: 82 },
    { week: 'Week 6', workouts: 6, totalVolume: 14200, avgIntensity: 85 },
  ];

  const bodyMetrics = [
    { metric: 'Chest', value: '42.5 in', change: '+1.2 in' },
    { metric: 'Arms', value: '15.5 in', change: '+0.8 in' },
    { metric: 'Waist', value: '32.5 in', change: '-1.5 in' },
    { metric: 'Thighs', value: '25.5 in', change: '+1.0 in' },
    { metric: 'Calves', value: '16.5 in', change: '+0.5 in' },
    { metric: 'Body Fat', value: '18%', change: '-2%' },
  ];

  const exerciseStats = [
    { exercise: 'Bench Press', personal_best: '275 lbs', reps: '1RM', trend: '↑ +15 lbs' },
    { exercise: 'Deadlifts', personal_best: '385 lbs', reps: '1RM', trend: '↑ +25 lbs' },
    { exercise: 'Squats', personal_best: '315 lbs', reps: '1RM', trend: '↑ +20 lbs' },
    { exercise: 'Pull-ups', personal_best: '15 reps', reps: 'Max', trend: '↑ +5 reps' },
    { exercise: 'Military Press', personal_best: '165 lbs', reps: '1RM', trend: '↑ +10 lbs' },
  ];

  const maxVolume = Math.max(...weeklyData.map(d => d.totalVolume));
  const maxIntensity = Math.max(...weeklyData.map(d => d.avgIntensity));

  return (
    <div className="advanced-analytics">
      <h2 className="section-title">Advanced Analytics</h2>

      <div className="analytics-grid">
        {/* Weekly Overview */}
        <div className="analytics-card wide-card">
          <h3 className="card-title">Weekly Workout Volume</h3>
          <div className="volume-chart">
            {weeklyData.map((data, idx) => (
              <div key={idx} className="volume-bar-wrapper">
                <div className="bar-container">
                  <div
                    className="volume-bar"
                    style={{ height: `${(data.totalVolume / maxVolume) * 200}px` }}
                    title={`Volume: ${data.totalVolume}`}
                  >
                    <span className="bar-label">{data.totalVolume}</span>
                  </div>
                </div>
                <span className="bar-week">{data.week}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Average Intensity */}
        <div className="analytics-card wide-card">
          <h3 className="card-title">Average Workout Intensity</h3>
          <div className="intensity-chart">
            {weeklyData.map((data, idx) => (
              <div key={idx} className="intensity-bar-wrapper">
                <div className="intensity-bar-container">
                  <div
                    className="intensity-bar"
                    style={{ height: `${(data.avgIntensity / maxIntensity) * 180}px` }}
                    title={`Intensity: ${data.avgIntensity}%`}
                  >
                    <span className="intensity-label">{data.avgIntensity}%</span>
                  </div>
                </div>
                <span className="intensity-week">{data.week}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Body Measurements */}
        <div className="analytics-card full-width">
          <h3 className="card-title">Body Measurements</h3>
          <div className="measurements-grid">
            {bodyMetrics.map((item, idx) => (
              <div key={idx} className="measurement-item">
                <div className="measurement-metric">{item.metric}</div>
                <div className="measurement-value">{item.value}</div>
                <div className="measurement-change positive">{item.change}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Records */}
        <div className="analytics-card full-width">
          <h3 className="card-title">Personal Records</h3>
          <div className="records-table">
            <div className="table-header">
              <div className="col-exercise">Exercise</div>
              <div className="col-pr">Personal Best</div>
              <div className="col-trend">Trend</div>
            </div>
            {exerciseStats.map((stat, idx) => (
              <div key={idx} className="table-row">
                <div className="col-exercise">
                  <span className="rank-badge">{idx + 1}</span>
                  {stat.exercise}
                </div>
                <div className="col-pr">
                  <span className="pr-value">{stat.personal_best}</span>
                  <span className="pr-type">{stat.reps}</span>
                </div>
                <div className="col-trend positive">{stat.trend}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Statistics */}
        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-label">Total Workouts</div>
              <div className="stat-number">27</div>
              <div className="stat-subtitle">This month</div>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon">⏰</div>
            <div className="stat-content">
              <div className="stat-label">Total Hours</div>
              <div className="stat-number">34.5</div>
              <div className="stat-subtitle">Training time</div>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <div className="stat-label">Calories Burned</div>
              <div className="stat-number">15,240</div>
              <div className="stat-subtitle">This month</div>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-label">Progress Rate</div>
              <div className="stat-number">+12%</div>
              <div className="stat-subtitle">Month over month</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdvancedAnalytics;
