import React, { useState } from 'react';
import '../styles/DailyRoutine.css';

function DailyRoutine() {
  const [routine, setRoutine] = useState({
    Monday: ['Chest Press', 'Bench Press', 'Cardio 30min'],
    Tuesday: ['Back Workout', 'Deadlifts', 'Pull-ups'],
    Wednesday: ['Leg Day', 'Squats', 'Lunges'],
    Thursday: ['Shoulders', 'Military Press', 'Lateral Raises'],
    Friday: ['Arms', 'Bicep Curls', 'Tricep Dips'],
    Saturday: ['Full Body', 'HIIT Training'],
    Sunday: ['Rest Day'],
  });

  const [newExercise, setNewExercise] = useState('');
  const [selectedDay, setSelectedDay] = useState('Monday');

  const handleAddExercise = () => {
    if (newExercise.trim()) {
      setRoutine(prev => ({
        ...prev,
        [selectedDay]: [...prev[selectedDay], newExercise]
      }));
      setNewExercise('');
    }
  };

  const handleRemoveExercise = (day, index) => {
    setRoutine(prev => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== index)
    }));
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="daily-routine">
      <h2 className="section-title">Weekly Routine</h2>
      
      <div className="routine-grid">
        {days.map(day => (
          <div key={day} className="routine-card">
            <h3 className="day-title">{day}</h3>
            <ul className="exercise-list">
              {routine[day].map((exercise, idx) => (
                <li key={idx} className="exercise-item">
                  <span className="exercise-name">{exercise}</span>
                  <button
                    onClick={() => handleRemoveExercise(day, idx)}
                    className="remove-btn"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="add-exercise-section">
        <h3 className="add-title">Add New Exercise</h3>
        <div className="add-form">
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="day-select"
          >
            {days.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
          <input
            type="text"
            value={newExercise}
            onChange={(e) => setNewExercise(e.target.value)}
            placeholder="Enter exercise name..."
            className="exercise-input"
            onKeyPress={(e) => e.key === 'Enter' && handleAddExercise()}
          />
          <button onClick={handleAddExercise} className="add-btn">Add</button>
        </div>
      </div>
    </div>
  );
}

export default DailyRoutine;
