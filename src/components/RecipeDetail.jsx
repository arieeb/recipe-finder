import React from "react";
import "./RecipeDetail.css";

const RecipeDetail = ({ meal, onClose }) => {
  // extract ingredients (API gives strIngredient1..20)
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <div className="recipe-detail-overlay">
      <div className="recipe-detail">
        <button className="close-btn" onClick={onClose}>✖</button>

        <h2>{meal.strMeal}</h2>
        <img src={meal.strMealThumb} alt={meal.strMeal} />

        <h3>Ingredients</h3>
        <ul>
          {ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h3>How to Make</h3>
        <p>{meal.strInstructions}</p>
      </div>
    </div>
  );
};

export default RecipeDetail;