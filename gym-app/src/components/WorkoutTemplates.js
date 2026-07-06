import React, { useState } from 'react';
import '../styles/WorkoutTemplates.css';

function WorkoutTemplates({ onApplyTemplate }) {
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const templates = [
    {
      id: 1,
      name: 'Push Day',
      description: 'Chest, Shoulders, Triceps',
      icon: '📤',
      exercises: [
        'Barbell Bench Press - 4x8',
        'Incline Dumbbell Press - 3x10',
        'Cable Flyes - 3x12',
        'Military Press - 4x8',
        'Lateral Raises - 3x12',
        'Tricep Dips - 3x10',
        'Rope Pushdowns - 3x12'
      ],
      difficulty: 'Intermediate',
      duration: '60 min'
    },
    {
      id: 2,
      name: 'Pull Day',
      description: 'Back, Biceps, Rear Delts',
      icon: '📥',
      exercises: [
        'Deadlifts - 4x5',
        'Pull-ups - 4x8',
        'Barbell Rows - 4x8',
        'Assisted Pull-ups - 3x10',
        'Face Pulls - 3x15',
        'Barbell Curls - 3x10',
        'Hammer Curls - 3x12'
      ],
      difficulty: 'Advanced',
      duration: '65 min'
    },
    {
      id: 3,
      name: 'Leg Day',
      description: 'Quads, Hamstrings, Glutes',
      icon: '🦵',
      exercises: [
        'Barbell Back Squats - 4x6',
        'Romanian Deadlifts - 3x8',
        'Leg Press - 3x10',
        'Leg Curls - 3x12',
        'Leg Extensions - 3x12',
        'Calf Raises - 3x15',
        'Walking Lunges - 3x12'
      ],
      difficulty: 'Advanced',
      duration: '70 min'
    },
    {
      id: 4,
      name: 'Full Body',
      description: 'Complete Total Body Workout',
      icon: '💪',
      exercises: [
        'Compound Bench Press - 3x8',
        'Barbell Squats - 3x8',
        'Bent Over Rows - 3x8',
        'Overhead Press - 3x10',
        'Pull-ups - 3x8',
        'Deadlifts - 2x5',
        'Dumbbell Rows - 3x10'
      ],
      difficulty: 'Intermediate',
      duration: '75 min'
    },
    {
      id: 5,
      name: 'HIIT Cardio',
      description: 'High Intensity Interval Training',
      icon: '🔥',
      exercises: [
        'Burpees - 30sec intense',
        'Jump Squats - 30sec intense',
        'Mountain Climbers - 30sec intense',
        'High Knees - 30sec intense',
        'Rest - 30sec',
        'Repeat 5 rounds'
      ],
      difficulty: 'Beginner',
      duration: '30 min'
    },
    {
      id: 6,
      name: 'Strength Focus',
      description: 'Heavy Weights & Low Reps',
      icon: '⚡',
      exercises: [
        'Barbell Back Squat - 5x3',
        'Barbell Bench Press - 5x3',
        'Deadlifts - 5x3',
        'Overhead Press - 5x3',
        'Barbell Rows - 5x3',
        'Assistance Work - 3x8-10'
      ],
      difficulty: 'Advanced',
      duration: '80 min'
    }
  ];

  const handleApplyTemplate = (template) => {
    onApplyTemplate(template);
    setSelectedTemplate(null);
  };

  return (
    <div className="templates-section">
      <h2 className="section-title">Workout Templates</h2>
      <p className="templates-subtitle">Choose from proven workout routines</p>

      {selectedTemplate ? (
        <div className="template-detail">
          <button
            onClick={() => setSelectedTemplate(null)}
            className="back-btn"
          >
            ← Back
          </button>

          <div className="detail-card">
            <div className="detail-header">
              <span className="detail-icon">{selectedTemplate.icon}</span>
              <div>
                <h3 className="detail-name">{selectedTemplate.name}</h3>
                <p className="detail-description">{selectedTemplate.description}</p>
              </div>
            </div>

            <div className="detail-meta">
              <span className="meta-item">
                ⏱️ <span className="meta-label">{selectedTemplate.duration}</span>
              </span>
              <span className="meta-item">
                📊 <span className="meta-label">{selectedTemplate.difficulty}</span>
              </span>
              <span className="meta-item">
                💪 <span className="meta-label">{selectedTemplate.exercises.length} Exercises</span>
              </span>
            </div>

            <div className="exercises-section">
              <h4 className="exercises-title">Exercises:</h4>
              <ul className="exercises-list">
                {selectedTemplate.exercises.map((exercise, idx) => (
                  <li key={idx} className="exercise-item">
                    <span className="exercise-number">{idx + 1}</span>
                    <span className="exercise-text">{exercise}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleApplyTemplate(selectedTemplate)}
              className="apply-template-btn"
            >
              Start This Workout
            </button>
          </div>
        </div>
      ) : (
        <div className="templates-grid">
          {templates.map(template => (
            <div
              key={template.id}
              className="template-card"
              onClick={() => setSelectedTemplate(template)}
            >
              <div className="template-icon">{template.icon}</div>
              <h3 className="template-name">{template.name}</h3>
              <p className="template-desc">{template.description}</p>
              <div className="template-footer">
                <span className="difficulty-badge">{template.difficulty}</span>
                <span className="duration-badge">{template.duration}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WorkoutTemplates;
