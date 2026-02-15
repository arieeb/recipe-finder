import React from 'react';
import './Recipes.css';

const Recipes = ({ type, meals = [], loading, onSelectMeal }) => {
  // 🔵 SEARCH MODE (API)
  if (type === 'search') {
    if (loading) {
      return <h2 className="status">Loading recipes...</h2>;
    }

    if (!meals || meals.length === 0) {
      return <h2 className="status">No recipes found 🍽️</h2>;
    }

    return (
      <section className="recipes">
        <h2 className="section-title">Search Results</h2>

        <div className="recipe-grid">
          {meals.map((meal) => (
            <div
              className="recipe-card"
              key={meal.idMeal}
              onClick={() => onSelectMeal(meal)}
            >
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <div className="recipe-info">
                <h3>{meal.strMeal}</h3>
                <p>
                  {meal.strArea} • {meal.strCategory}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // 🟢 POPULAR MODE (STATIC)
  return (
    <section className="recipes">
      <h2 className="section-title">Popular Recipes</h2>

      <div className="recipe-grid">
        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" />
          <div className="recipe-info">
            <h3>Creamy Pasta</h3>
            <p>Italian • 30 mins</p>
          </div>
        </div>

        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" />
          <div className="recipe-info">
            <h3>Cheese Pizza</h3>
            <p>American • 25 mins</p>
          </div>
        </div>

        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c" />
          <div className="recipe-info">
            <h3>Healthy Salad</h3>
            <p>Vegan • 15 mins</p>
          </div>
        </div>

        <div className="recipe-card">
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd" />
          <div className="recipe-info">
            <h3>Veg Burger</h3>
            <p>Fast Food • 20 mins</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recipes;
