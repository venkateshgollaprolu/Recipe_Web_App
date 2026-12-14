# 🍳 Recipe Finder Web App

A modern, responsive, and interactive **Recipe Finder Web Application** built using HTML5, CSS3, and JavaScript. Discover delicious recipes from around the world, search for your favourite meals, explore different food categories and international cuisines, view detailed cooking instructions, and save your favourite recipes.

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-EXPLORE_RECIPES-16A34A?style=for-the-badge)](https://venkateshgollaprolu.github.io/Recipe_Web_App/)

[![GitHub Repository](https://img.shields.io/badge/GITHUB-VIEW_REPOSITORY-181717?style=for-the-badge&logo=github)](https://github.com/venkateshgollaprolu/Recipe_Web_App)

---

## 📸 Application Screenshots

### 1. Homepage

![Recipe Finder Homepage](screenshots/Homepage.png)

### 2. Recipe Search Results

![Recipe Search Results](screenshots/Search_results.png)

### 3. Recipe Details

![Recipe Details](screenshots/Recipe.png)

### 4. Favourite Recipes

![Favourite Recipes](screenshots/Favourites.png)

### 5. Cooking Instructions

![Cooking Instructions](screenshots/Cooking_Instructions.png)

### 6. Mobile Interface

![Recipe Finder Mobile Interface](screenshots/mobile_view.jpeg)

---

## 📖 About This Project

The **Recipe Finder Web App** is a web-based application designed to help users discover, explore, and manage recipes through a simple and user-friendly interface.

The application integrates with the **TheMealDB API** to retrieve recipe information and dynamically display meals, ingredients, measurements, and cooking instructions.

Users can search for recipes, explore food categories, discover international cuisines, view detailed cooking information, and save their favourite meals for future reference.

### 🎯 Project Objectives

- Develop a practical API-based web application.
- Understand REST API integration using JavaScript.
- Retrieve and display dynamic data from an external API.
- Implement search and filtering functionality.
- Manage favourite recipes using browser Local Storage.
- Build responsive user interfaces using CSS.
- Gain practical experience in GitHub and website deployment.

### 💡 Learning Outcomes

This project demonstrates practical knowledge of:

- HTML5 semantic structure.
- CSS styling and responsive web design.
- JavaScript programming and DOM manipulation.
- Fetch API and asynchronous data retrieval.
- REST API integration.
- Browser Local Storage.
- GitHub repository management and GitHub Pages deployment.

---

## ✨ Key Features

### 🔍 1. Recipe Search

- Search recipes by meal name.
- Display dynamically retrieved search results.
- Show recipe images and meal names.
- Handle empty search results.

### 🍽️ 2. Category Exploration

- Retrieve available food categories.
- Explore recipes by category.
- Filter meals based on selected categories.

### 🌍 3. International Cuisine Discovery

- Discover different international cuisines.
- Filter recipes by area or cuisine.
- Explore meals from different parts of the world.

### 🎲 4. Random Recipe Discovery

- Discover random recipes using the Surprise Me feature.
- Explore new meals without entering a search query.

### 📖 5. Detailed Recipe Information

- View individual recipe details.
- Display ingredient names and measurements.
- Read step-by-step cooking instructions.
- Access recipe information dynamically.

### ❤️ 6. Favourite Recipes

- Add recipes to favourites.
- Remove recipes from favourites.
- Access saved recipes through the Favourites section.
- Preserve favourite recipes using browser Local Storage.

### 📱 7. Responsive User Interface

- Modern and clean interface.
- Responsive layouts for desktop, tablet, and mobile devices.
- Interactive recipe cards and navigation.
- User-friendly browsing experience.

### ⚠️ 8. Error Handling

- Loading state handling.
- Empty search result handling.
- API error handling.
- User-friendly feedback when data is unavailable.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and interactivity |
| TheMealDB API | Recipe data retrieval |
| Fetch API | HTTP requests and API integration |
| Local Storage | Persistent favourite recipes |
| GitHub | Source code management |
| GitHub Pages | Website deployment |

---

## 🔗 API Integration

This project uses the public **TheMealDB API** to retrieve recipe information.

**API Provider:** [TheMealDB](https://www.themealdb.com/api.php)

### API Endpoints

| Functionality | API Endpoint |
|---|---|
| Search Recipes | `search.php?s=Arrabiata` |
| Retrieve Categories | `categories.php` |
| Filter by Category | `filter.php?c=Seafood` |
| Retrieve Cuisine List | `list.php?a=list` |
| Filter by Cuisine | `filter.php?a=Indian` |
| Random Recipe | `random.php` |
| Recipe Details | `lookup.php?i=52772` |

**API Base URL:**

```text
https://www.themealdb.com/api/json/v1/1/
```

The application uses the public development API key `1` for educational and development purposes.

---

## 💾 Local Storage Implementation

Browser Local Storage is used to preserve favourite recipes between visits.

| Stored Information | Purpose |
|---|---|
| Favourite Recipes | Saves selected recipes |
| Recipe IDs | Identifies saved recipes |
| Favourite Collection | Allows users to revisit saved meals |

Saved favourites remain available after refreshing the page, provided browser Local Storage is not cleared.

---

## 📂 Project Structure

```text
Recipe_Web_App/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
    ├── Cooking_Instructions.png
    ├── Favourites.png
    ├── Homepage.png
    ├── Recipe.png
    ├── Search_results.png
    └── mobile_view.jpeg
```

### File Description

| File / Folder | Description |
|---|---|
| `index.html` | Main application structure |
| `style.css` | Visual design and responsive styling |
| `script.js` | API integration and application functionality |
| `screenshots/` | Application screenshots |
| `README.md` | Project documentation |

---

## 🎮 How to Use

1. Open the Recipe Finder Web App.
2. Browse the homepage to discover recipes.
3. Enter a meal name in the search box.
4. Click **Search** to view matching recipes.
5. Explore recipes using category filters.
6. Discover international meals using cuisine filters.
7. Use **Surprise Me** to discover a random recipe.
8. Select a recipe to view its details.
9. Explore ingredients, measurements, and cooking instructions.
10. Click the Favourite option to save a recipe.
11. Visit the Favourites section to access saved recipes.

---

## 📱 Responsive Design

The application is designed to provide a consistent experience across different screen sizes.

| Device | Supported Interface |
|---|---|
| Desktop | Full recipe browsing interface |
| Tablet | Adaptive layout |
| Mobile | Mobile-friendly navigation and recipe cards |

The mobile interface is also documented in the application screenshots.

---

## 🧪 Testing and Verification

The project includes the following functional testing areas:

- [x] Homepage and application structure
- [x] Recipe search functionality
- [x] Dynamic recipe results
- [x] Category exploration
- [x] Cuisine discovery
- [x] Random recipe discovery
- [x] Recipe details
- [x] Ingredients and measurements
- [x] Cooking instructions
- [x] Add and remove favourites
- [x] Local Storage integration
- [x] Loading and error handling
- [x] Responsive interface
- [x] GitHub repository documentation

---

## 🚀 Installation and Usage

### 1. Clone the Repository

```bash
git clone https://github.com/venkateshgollaprolu/Recipe_Web_App.git
```

### 2. Navigate to the Project Folder

```bash
cd Recipe_Web_App
```

### 3. Open the Application

Open `index.html` in your web browser.

No additional package installation or build process is required.

An internet connection is required to retrieve live recipe information from TheMealDB API.

---

## 🌐 Live Deployment

The project is intended to be hosted using **GitHub Pages**.

| Resource | Link |
|---|---|
| GitHub Repository | [Recipe_Web_App](https://github.com/venkateshgollaprolu/Recipe_Web_App) |
| Live Application | [Open Recipe Finder](https://venkateshgollaprolu.github.io/Recipe_Web_App/) |
| API Provider | [TheMealDB](https://www.themealdb.com/api.php) |

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- Add advanced ingredient-based search.
- Introduce recipe difficulty levels.
- Add preparation and cooking time filters.
- Implement meal planning functionality.
- Add nutritional information.
- Introduce user-specific recipe collections.
- Add pagination or infinite scrolling.
- Improve recipe recommendations.

---

## 👨‍💻 Author

**Venkatesh Gollaprolu**

B.Sc. Computer Science Student | Educator | Web Development Enthusiast

Interested in computer science, web development, and building practical technology projects.

- **GitHub:** [@venkateshgollaprolu](https://github.com/venkateshgollaprolu)

---

## 📄 License

This project is developed for educational and portfolio purposes.

Recipe information and meal images are provided by [TheMealDB](https://www.themealdb.com/).

---

**⭐ If you find this project useful, consider starring the repository!**

Built with ❤️ using HTML, CSS, JavaScript, and TheMealDB API.
