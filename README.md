
# 🍳 Recipe Finder App

A modern and responsive Recipe Finder application that helps users discover delicious recipes from around the world using TheMealDB API.

Search for your favorite meals, explore different food categories, discover international cuisines, view detailed cooking instructions, and save your favorite recipes.

## 🌐 Live Demo

**[View Recipe Finder App](https://venkateshgollaprolu.github.io/Recipe_App/)**

## 📌 Project Overview

Recipe Finder is a web-based application developed using HTML, CSS, and JavaScript.

It integrates with TheMealDB API to retrieve real-time recipe information and dynamically display recipes.

The application provides a simple and interactive interface for searching, exploring, and managing favorite recipes.

## ✨ Key Features

- 🔍 Search recipes by name
- 🎲 Discover random recipes
- 🍽️ Explore recipes by food category
- 🌍 Filter recipes by international cuisine
- 🖼️ Dynamic recipe cards with images
- 📖 Detailed recipe information
- 🥗 Ingredients and measurements
- 👨‍🍳 Step-by-step cooking instructions
- ❤️ Add and remove favorite recipes
- 💾 Save favorites using Local Storage
- 📱 Responsive design for mobile, tablet, and desktop
- ⚠️ Loading, empty-result, and error handling

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactivity |
| TheMealDB API | Recipe data |
| Local Storage | Persistent favorite recipes |
| GitHub Pages | Website deployment |

## 🔗 API Integration

This project uses the public TheMealDB API.

**API Website:** https://www.themealdb.com/api.php

Main API endpoints:

| Function | Endpoint |
|---|---|
| Search Recipes | `search.php?s=Arrabiata` |
| Categories | `categories.php` |
| Category Filter | `filter.php?c=Seafood` |
| Cuisine List | `list.php?a=list` |
| Cuisine Filter | `filter.php?a=Indian` |
| Random Recipe | `random.php` |
| Recipe Details | `lookup.php?i=52772` |

The application uses API key `1` for development and educational purposes.

## 📂 Project Structure

```text
Recipe_App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 📸 Screenshots

Add your actual project screenshots below.

### Home Page
![Recipe Finder Home Page](screenshots/home.png)

### Recipe Search Results
![Recipe Search Results](screenshots/search-results.png)

### Recipe Details
![Recipe Details](screenshots/recipe-details.png)

### Favorites Section
![Favorite Recipes](screenshots/favorites.png)

### Responsive Interface
![Responsive Design](screenshots/responsive.png)

> Replace these image paths with the actual screenshot files and filenames in your repository.

## 🚀 Installation and Usage

1. Clone the repository:

   ```bash
   git clone https://github.com/venkateshgollaprolu/Recipe_App.git
   ```

2. Open the project folder:

   ```bash
   cd Recipe_App
   ```

3. Open `index.html` in your browser.

4. Search for recipes and explore the available features.

No additional package installation is required.

## 💡 How to Use

1. Enter a recipe name in the search box.
2. Click Search to view matching recipes.
3. Explore recipes using category and cuisine filters.
4. Click Surprise Me to discover a random recipe.
5. Select View Recipe to see ingredients and instructions.
6. Click the Favorite button to save a recipe.
7. Visit the Favorites section to access saved recipes.

## 🌍 Deployment

This application is deployed using GitHub Pages.

Repository:
https://github.com/venkateshgollaprolu/Recipe_App

Live Website:
https://venkateshgollaprolu.github.io/Recipe_App/

## 👨‍💻 Author

**Venkatesh Gollaprolu**

B.Sc. Computer Science Student | Web Development Enthusiast

GitHub: https://github.com/venkateshgollaprolu

## 📄 License

This project is developed for educational and portfolio purposes.

Recipe data is provided by TheMealDB API.
