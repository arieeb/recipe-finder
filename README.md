🍳 Recipe Finder App

A modern React-based Recipe Finder application that allows users to search for recipes, view popular dishes, and see step-by-step cooking instructions using the TheMealDB API.

🚀 Features

🔍 Search recipes by name

🏠 Landing page with Hero section

⭐ Popular recipes shown before search

📋 Dynamic search results from API

👆 Click a recipe to view:

Ingredients

Cooking instructions

⏳ Loading & empty-state handling

🧠 Clean React architecture (state lifting & props)

🛠️ Tech Stack

React (Hooks)

CSS (Flexbox & Grid)

TheMealDB API

JavaScript (ES6+)

📂 Project Structure
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Recipes.jsx
│   ├── RecipeDetail.jsx
│
├── App.jsx
├── style.css
└── index.js
🔗 API Used

TheMealDB – Free Recipe API

Example endpoint:

https://www.themealdb.com/api/json/v1/1/search.php?s=chicken
⚙️ How It Works

App loads → Hero section + Popular Recipes

User searches for a recipe

Hero & Popular section disappear

API fetches matching recipes

Results are displayed dynamically

Clicking a recipe opens a detail view with:

Ingredients

Instructions

🧠 Core Concepts Used

useState for state management

Conditional rendering

Props drilling

API fetching with fetch

Handling async states (loading, empty results)

▶️ Getting Started
1️⃣ Clone the repository
git clone https://github.com/your-username/recipe-finder.git
2️⃣ Install dependencies
npm install
3️⃣ Run the app
npm start

App runs at:

http://localhost:3000
✨ Future Improvements (Optional)

📱 Mobile-first responsive design

🎥 YouTube cooking video integration

❤️ Save favorite recipes

🔎 Ingredient-based search

🌐 Deploy on Vercel / Netlify

🙌 Acknowledgements

TheMealDB
 for the free recipe API

React documentation & community

📌 Author

Arieeb Ali
Built as a hands-on React project to understand real-world component architecture and API integration.
