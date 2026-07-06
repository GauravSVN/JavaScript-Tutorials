import React, { useState } from 'react';
import '../styles/NutritionTracker.css';

function NutritionTracker() {
  const [meals, setMeals] = useState([
    { id: 1, name: 'Breakfast - Oatmeal', calories: 350, protein: 15, carbs: 55, fats: 8 },
    { id: 2, name: 'Lunch - Chicken Breast', calories: 450, protein: 45, carbs: 40, fats: 10 },
    { id: 3, name: 'Snack - Protein Bar', calories: 200, protein: 20, carbs: 20, fats: 5 },
  ]);

  const [newMeal, setNewMeal] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: ''
  });

  const dailyGoals = {
    calories: 2500,
    protein: 150,
    carbs: 300,
    fats: 80
  };

  const totals = {
    calories: meals.reduce((sum, meal) => sum + meal.calories, 0),
    protein: meals.reduce((sum, meal) => sum + meal.protein, 0),
    carbs: meals.reduce((sum, meal) => sum + meal.carbs, 0),
    fats: meals.reduce((sum, meal) => sum + meal.fats, 0),
  };

  const handleAddMeal = () => {
    if (newMeal.name && newMeal.calories) {
      const meal = {
        id: meals.length + 1,
        name: newMeal.name,
        calories: parseInt(newMeal.calories) || 0,
        protein: parseInt(newMeal.protein) || 0,
        carbs: parseInt(newMeal.carbs) || 0,
        fats: parseInt(newMeal.fats) || 0,
      };
      setMeals([...meals, meal]);
      setNewMeal({ name: '', calories: '', protein: '', carbs: '', fats: '' });
    }
  };

  const handleDeleteMeal = (id) => {
    setMeals(meals.filter(meal => meal.id !== id));
  };

  const getProgressPercentage = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };

  const caloriePercent = getProgressPercentage(totals.calories, dailyGoals.calories);
  const proteinPercent = getProgressPercentage(totals.protein, dailyGoals.protein);
  const carbsPercent = getProgressPercentage(totals.carbs, dailyGoals.carbs);
  const fatsPercent = getProgressPercentage(totals.fats, dailyGoals.fats);

  return (
    <div className="nutrition-tracker">
      <h2 className="section-title">Daily Nutrition</h2>

      <div className="nutrition-summary">
        <div className="summary-card">
          <div className="summary-label">Calories</div>
          <div className="summary-value">{totals.calories}</div>
          <div className="summary-goal">Goal: {dailyGoals.calories}</div>
          <div className="progress-bar">
            <div
              className="progress-fill calories-fill"
              style={{ width: `${caloriePercent}%` }}
            ></div>
          </div>
          <div className="progress-text">{Math.round(caloriePercent)}%</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Protein</div>
          <div className="summary-value">{totals.protein}g</div>
          <div className="summary-goal">Goal: {dailyGoals.protein}g</div>
          <div className="progress-bar">
            <div
              className="progress-fill protein-fill"
              style={{ width: `${proteinPercent}%` }}
            ></div>
          </div>
          <div className="progress-text">{Math.round(proteinPercent)}%</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Carbs</div>
          <div className="summary-value">{totals.carbs}g</div>
          <div className="summary-goal">Goal: {dailyGoals.carbs}g</div>
          <div className="progress-bar">
            <div
              className="progress-fill carbs-fill"
              style={{ width: `${carbsPercent}%` }}
            ></div>
          </div>
          <div className="progress-text">{Math.round(carbsPercent)}%</div>
        </div>

        <div className="summary-card">
          <div className="summary-label">Fats</div>
          <div className="summary-value">{totals.fats}g</div>
          <div className="summary-goal">Goal: {dailyGoals.fats}g</div>
          <div className="progress-bar">
            <div
              className="progress-fill fats-fill"
              style={{ width: `${fatsPercent}%` }}
            ></div>
          </div>
          <div className="progress-text">{Math.round(fatsPercent)}%</div>
        </div>
      </div>

      <div className="add-meal-section">
        <h3 className="add-title">Log Meal</h3>
        <div className="meal-form">
          <input
            type="text"
            value={newMeal.name}
            onChange={(e) => setNewMeal({...newMeal, name: e.target.value})}
            placeholder="Meal name"
            className="meal-input"
          />
          <input
            type="number"
            value={newMeal.calories}
            onChange={(e) => setNewMeal({...newMeal, calories: e.target.value})}
            placeholder="Calories"
            className="meal-input small"
          />
          <input
            type="number"
            value={newMeal.protein}
            onChange={(e) => setNewMeal({...newMeal, protein: e.target.value})}
            placeholder="Protein (g)"
            className="meal-input small"
          />
          <input
            type="number"
            value={newMeal.carbs}
            onChange={(e) => setNewMeal({...newMeal, carbs: e.target.value})}
            placeholder="Carbs (g)"
            className="meal-input small"
          />
          <input
            type="number"
            value={newMeal.fats}
            onChange={(e) => setNewMeal({...newMeal, fats: e.target.value})}
            placeholder="Fats (g)"
            className="meal-input small"
          />
          <button onClick={handleAddMeal} className="add-meal-btn">Add Meal</button>
        </div>
      </div>

      <div className="meals-history">
        <h3 className="history-title">Today's Meals</h3>
        <div className="meals-list">
          {meals.map(meal => (
            <div key={meal.id} className="meal-item">
              <div className="meal-info">
                <h4 className="meal-name">{meal.name}</h4>
                <div className="meal-macros">
                  <span className="macro">🔥 {meal.calories} cal</span>
                  <span className="macro">💪 {meal.protein}g protein</span>
                  <span className="macro">🌾 {meal.carbs}g carbs</span>
                  <span className="macro">🧈 {meal.fats}g fat</span>
                </div>
              </div>
              <button
                onClick={() => handleDeleteMeal(meal.id)}
                className="delete-meal-btn"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NutritionTracker;
