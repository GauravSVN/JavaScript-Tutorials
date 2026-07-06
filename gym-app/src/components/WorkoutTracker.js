import React, { useState } from 'react';
import '../styles/WorkoutTracker.css';

function WorkoutTracker() {
  const [workouts, setWorkouts] = useState([
    { id: 1, date: '2024-01-15', exercise: 'Bench Press', sets: 4, reps: 8, weight: 225 },
    { id: 2, date: '2024-01-14', exercise: 'Deadlifts', sets: 3, reps: 5, weight: 315 },
    { id: 3, date: '2024-01-13', exercise: 'Squats', sets: 4, reps: 6, weight: 285 },
  ]);

  const [formData, setFormData] = useState({
    exercise: '',
    sets: '',
    reps: '',
    weight: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddWorkout = () => {
    if (formData.exercise && formData.sets && formData.reps && formData.weight) {
      const newWorkout = {
        id: workouts.length + 1,
        date: new Date().toISOString().split('T')[0],
        ...formData,
        sets: parseInt(formData.sets),
        reps: parseInt(formData.reps),
        weight: parseInt(formData.weight)
      };
      setWorkouts([newWorkout, ...workouts]);
      setFormData({ exercise: '', sets: '', reps: '', weight: '' });
    }
  };

  const handleDeleteWorkout = (id) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  return (
    <div className="workout-tracker">
      <h2 className="section-title">Log Workout</h2>
      
      <div className="tracker-form">
        <div className="form-row">
          <div className="form-field">
            <label>Exercise Name</label>
            <input
              type="text"
              name="exercise"
              value={formData.exercise}
              onChange={handleInputChange}
              placeholder="e.g., Bench Press"
              className="input-field"
            />
          </div>
          <div className="form-field">
            <label>Sets</label>
            <input
              type="number"
              name="sets"
              value={formData.sets}
              onChange={handleInputChange}
              placeholder="4"
              className="input-field"
            />
          </div>
          <div className="form-field">
            <label>Reps</label>
            <input
              type="number"
              name="reps"
              value={formData.reps}
              onChange={handleInputChange}
              placeholder="8"
              className="input-field"
            />
          </div>
          <div className="form-field">
            <label>Weight (lbs)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
              placeholder="225"
              className="input-field"
            />
          </div>
        </div>
        <button onClick={handleAddWorkout} className="submit-btn">Log Workout</button>
      </div>

      <h3 className="history-title">Workout History</h3>
      <div className="workout-list">
        {workouts.map(workout => (
          <div key={workout.id} className="workout-item">
            <div className="workout-info">
              <div className="workout-header">
                <h4 className="workout-name">{workout.exercise}</h4>
                <span className="workout-date">{workout.date}</span>
              </div>
              <div className="workout-stats">
                <span className="stat">
                  <span className="stat-label">Sets:</span>
                  <span className="stat-value">{workout.sets}</span>
                </span>
                <span className="stat">
                  <span className="stat-label">Reps:</span>
                  <span className="stat-value">{workout.reps}</span>
                </span>
                <span className="stat">
                  <span className="stat-label">Weight:</span>
                  <span className="stat-value">{workout.weight} lbs</span>
                </span>
              </div>
            </div>
            <button
              onClick={() => handleDeleteWorkout(workout.id)}
              className="delete-btn"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkoutTracker;
