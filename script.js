
/* =========================================================
   RECIPE FINDER - COMPLETE JAVASCRIPT
   Project: Recipe_App
   API: TheMealDB
   Version: 1.0
   =========================================================

   FEATURES:
   1. Recipe Search
   2. Dynamic Category Filtering
   3. Dynamic Cuisine Filtering
   4. Random Recipe Discovery
   5. Dynamic Recipe Cards
   6. Detailed Recipe Modal
   7. Ingredients and Measurements
   8. Cooking Instructions
   9. Original Recipe and YouTube Links
   10. Favorites with Local Storage
   11. Loading, Empty and Error States
   12. Responsive UI Support

   ========================================================= */


// =========================================================
// 1. API CONFIGURATION
// =========================================================

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const FAVORITES_STORAGE_KEY = "recipeFinderFavorites";


// =========================================================
// 2. SELECT HTML ELEMENTS
// =========================================================

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");

const randomButton = document.getElementById("random-btn");

const categoryList = document.getElementById("category-list");
const cuisineSelect = document.getElementById("cuisine-select");

const resultsMessage = document.getElementById("results-message");
const recipeGrid = document.getElementById("recipe-grid");
const favoritesGrid = document.getElementById("favorites-grid");

const recipesHeading = document.getElementById("recipes-heading");

const recipeModal = document.getElementById("recipe-modal");
const modalClose = document.getElementById("modal-close");
const recipeDetails = document.getElementById("recipe-details");


// =========================================================
// 3. APPLICATION STATE
// =========================================================

let recipesData = [];

let favoritesData = loadFavorites();

let currentRequestController = null;
let detailRequestController = null;


// =========================================================
// 4. INITIALIZE APPLICATION
// =========================================================

document.addEventListener("DOMContentLoaded", initializeApp);


function initializeApp() {

    // Verify essential HTML elements.
    const requiredElements = [
        searchForm,
        searchInput,
        randomButton,
        categoryList,
        cuisineSelect,
        resultsMessage,
        recipeGrid,
        favoritesGrid,
        recipeModal,
        modalClose,
        recipeDetails
    ];

    if (requiredElements.some(element => !element)) {

        console.error(
            "Recipe Finder Error: One or more required HTML elements are missing."
        );

        return;
    }

    // Initial application message.
    resultsMessage.textContent =
        "Discover delicious recipes. Search or explore by category and cuisine!";

    recipeGrid.innerHTML = `
        <div class="empty-state">
            <h3>Welcome to Recipe Finder!</h3>
            <p>Search for your favorite recipes or explore different cuisines.</p>
        </div>
    `;

    // Search functionality.
    searchForm.addEventListener("submit", handleSearch);

    // Random recipe functionality.
    randomButton.addEventListener("click", handleRandomRecipe);

    // Category filtering.
    categoryList.addEventListener("click", handleCategoryClick);

    // Cuisine filtering.
    cuisineSelect.addEventListener("change", handleCuisineChange);

    // Recipe card actions.
    recipeGrid.addEventListener("click", handleRecipeCardClick);

    // Favorite card actions.
    favoritesGrid.addEventListener("click", handleRecipeCardClick);

    // Modal functionality.
    modalClose.addEventListener("click", closeRecipeModal);

    recipeModal.addEventListener("click", event => {

        if (event.target === recipeModal) {
            closeRecipeModal();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            recipeModal.classList.contains("show")
        ) {
            closeRecipeModal();
        }

    });

    // Load dynamic data.
    loadCategories();
    loadCuisines();

    // Load saved favorites.
    displayFavorites();

    console.log("Recipe Finder initialized successfully.");

}


// =========================================================
// 5. RECIPE SEARCH
// =========================================================

async function handleSearch(event) {

    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {

        resultsMessage.textContent =
            "Please enter a recipe name to search.";

        searchInput.focus();

        return;
    }

    resetActiveFilters();

    const requestURL =
        `${API_BASE_URL}/search.php?s=${encodeURIComponent(searchTerm)}`;

    await fetchAndDisplayRecipes(
        requestURL,
        `Searching for "${searchTerm}"...`,
        `Found {count} recipe(s) for "${searchTerm}".`,
        `No recipes found for "${searchTerm}".`
    );

}


// =========================================================
// 6. LOAD CATEGORIES FROM THE API
// =========================================================

async function loadCategories() {

    categoryList.innerHTML = `
        <p class="loading">Loading categories...</p>
    `;

    try {

        const response = await fetch(
            `${API_BASE_URL}/categories.php`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.categories)) {
            throw new Error("Invalid category response.");
        }

        displayCategories(data.categories);

    } catch (error) {

        console.error("Category Loading Error:", error);

        categoryList.innerHTML = `
            <p class="error-message">
                Unable to load categories. Please refresh the page.
            </p>
        `;

    }

}


// =========================================================
// 7. DISPLAY CATEGORY BUTTONS
// =========================================================

function displayCategories(categories) {

    const allButton = `
        <button
            type="button"
            class="active"
            data-category="all"
        >
            All Recipes
        </button>
    `;

    const categoryButtons = categories.map(category => {

        const name = escapeHTML(category.strCategory);

        return `
            <button
                type="button"
                data-category="${name}"
            >
                ${name}
            </button>
        `;

    }).join("");

    categoryList.innerHTML = allButton + categoryButtons;

}


// =========================================================
// 8. HANDLE CATEGORY SELECTION
// =========================================================

async function handleCategoryClick(event) {

    const button = event.target.closest("button[data-category]");

    if (!button || !categoryList.contains(button)) {
        return;
    }

    const selectedCategory = button.dataset.category;

    // Update active category.
    categoryList.querySelectorAll("button").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    // Clear other filters.
    searchInput.value = "";
    cuisineSelect.value = "";

    if (selectedCategory === "all") {

        cancelCurrentRequest();

        recipesData = [];

        resultsMessage.textContent =
            "Choose a category, cuisine or search for a recipe.";

        recipeGrid.innerHTML = `
            <div class="empty-state">
                <h3>Explore Delicious Recipes</h3>
                <p>Choose a category or search for a recipe.</p>
            </div>
        `;

        return;
    }

    await filterByCategory(selectedCategory);

}


// =========================================================
// 9. FILTER RECIPES BY CATEGORY
// =========================================================

async function filterByCategory(category) {

    const requestURL =
        `${API_BASE_URL}/filter.php?c=${encodeURIComponent(category)}`;

    await fetchAndDisplayRecipes(
        requestURL,
        `Loading ${category} recipes...`,
        `Found {count} ${category} recipes.`,
        `No recipes found in ${category}.`
    );

}


// =========================================================
// 10. LOAD CUISINES FROM THE API
// =========================================================

async function loadCuisines() {

    cuisineSelect.innerHTML = `
        <option value="">Loading cuisines...</option>
    `;

    try {

        const response = await fetch(
            `${API_BASE_URL}/list.php?a=list`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.meals)) {
            throw new Error("Invalid cuisine response.");
        }

        displayCuisines(data.meals);

    } catch (error) {

        console.error("Cuisine Loading Error:", error);

        cuisineSelect.innerHTML = `
            <option value="">Unable to load cuisines</option>
        `;

    }

}


// =========================================================
// 11. DISPLAY CUISINE OPTIONS
// =========================================================

function displayCuisines(cuisines) {

    const options = cuisines.map(cuisine => {

        const area = escapeHTML(cuisine.strArea);

        return `
            <option value="${area}">
                ${area}
            </option>
        `;

    }).join("");

    cuisineSelect.innerHTML = `
        <option value="">Select a Cuisine</option>
        ${options}
    `;

}


// =========================================================
// 12. HANDLE CUISINE SELECTION
// =========================================================

async function handleCuisineChange() {

    const selectedCuisine = cuisineSelect.value;

    if (!selectedCuisine) {
        return;
    }

    resetActiveCategories();

    searchInput.value = "";

    await filterByCuisine(selectedCuisine);

}


// =========================================================
// 13. FILTER RECIPES BY CUISINE
// =========================================================

async function filterByCuisine(cuisine) {

    const requestURL =
        `${API_BASE_URL}/filter.php?a=${encodeURIComponent(cuisine)}`;

    await fetchAndDisplayRecipes(
        requestURL,
        `Finding ${cuisine} recipes...`,
        `Found {count} ${cuisine} recipes.`,
        `No recipes found for ${cuisine} cuisine.`
    );

}


// =========================================================
// 14. COMMON API REQUEST FUNCTION
// =========================================================

async function fetchAndDisplayRecipes(
    requestURL,
    loadingMessage,
    successMessage,
    emptyMessage
) {

    cancelCurrentRequest();

    const controller = new AbortController();

    currentRequestController = controller;

    resultsMessage.textContent = loadingMessage;

    recipeGrid.innerHTML = `
        <div class="loading">
            <h3>Finding Recipes...</h3>
            <p>Please wait while we retrieve the recipes.</p>
        </div>
    `;

    try {

        const response = await fetch(requestURL, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!data || !("meals" in data)) {
            throw new Error("Invalid API response.");
        }

        recipesData = Array.isArray(data.meals) ? data.meals : [];

        if (recipesData.length > 0) {

            resultsMessage.textContent =
                successMessage.replace("{count}", recipesData.length);

            displayRecipes(recipesData);

        } else {

            resultsMessage.textContent = emptyMessage;

            recipeGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No Recipes Found</h3>
                    <p>Try another search, category or cuisine.</p>
                </div>
            `;

        }

        console.log("Recipes retrieved:", recipesData);

    } catch (error) {

        if (error.name === "AbortError") {
            return;
        }

        console.error("Recipe API Error:", error);

        recipesData = [];

        resultsMessage.textContent =
            "Unable to retrieve recipes. Please try again.";

        recipeGrid.innerHTML = `
            <div class="error-message">
                <h3>Something Went Wrong!</h3>
                <p>Check your internet connection and try again.</p>
            </div>
        `;

    } finally {

        if (currentRequestController === controller) {
            currentRequestController = null;
        }

    }

}


// =========================================================
// 15. RANDOM RECIPE DISCOVERY
// =========================================================

async function handleRandomRecipe(event) {

    if (event) {
        event.preventDefault();
    }

    resetActiveFilters();

    searchInput.value = "";

    await fetchAndDisplayRecipes(
        `${API_BASE_URL}/random.php`,
        "Discovering a surprise recipe...",
        "Your surprise recipe is ready! Enjoy discovering something new.",
        "Unable to find a random recipe. Please try again."
    );

}


// =========================================================
// 16. CANCEL PREVIOUS API REQUEST
// =========================================================

function cancelCurrentRequest() {

    if (currentRequestController) {

        currentRequestController.abort();

        currentRequestController = null;

    }

}


// =========================================================
// 17. RESET FILTERS
// =========================================================

function resetActiveFilters() {

    resetActiveCategories();

    cuisineSelect.value = "";

}


function resetActiveCategories() {

    categoryList.querySelectorAll("button").forEach(button => {
        button.classList.remove("active");
    });

}


// =========================================================
// 18. DISPLAY DYNAMIC RECIPE CARDS
// =========================================================

function displayRecipes(recipes) {

    if (!Array.isArray(recipes) || recipes.length === 0) {

        recipeGrid.innerHTML = `
            <div class="empty-state">
                No recipes available.
            </div>
        `;

        return;
    }

    recipeGrid.innerHTML = recipes.map(recipe => {

        const id = escapeHTML(recipe.idMeal || "");

        const name = escapeHTML(
            recipe.strMeal || "Untitled Recipe"
        );

        const image = getSafeImageURL(recipe.strMealThumb);

        const category = escapeHTML(
            recipe.strCategory || "See recipe details"
        );

        const area = escapeHTML(
            recipe.strArea || "See recipe details"
        );

        const isFavorite = favoritesData.some(
            favorite => favorite.idMeal === recipe.idMeal
        );

        return `

            <article class="recipe-card" data-id="${id}">

                <img
                    src="${image}"
                    alt="${name}"
                    loading="lazy"
                >

                <div class="recipe-card-content">

                    <h3>${name}</h3>

                    <p>
                        <strong>Category:</strong> ${category}
                    </p>

                    <p>
                        <strong>Cuisine:</strong> ${area}
                    </p>

                    <div class="recipe-card-actions">

                        <button
                            type="button"
                            class="view-recipe-btn"
                            data-action="view"
                            data-id="${id}"
                        >
                            View Recipe
                        </button>

                        <button
                            type="button"
                            class="favorite-btn"
                            data-action="favorite"
                            data-id="${id}"
                            aria-pressed="${isFavorite}"
                        >
                            ${isFavorite ? "♥ Saved" : "♡ Favorite"}
                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");

}


// =========================================================
// 19. HANDLE RECIPE CARD ACTIONS
// =========================================================

function handleRecipeCardClick(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const recipeId = button.dataset.id;

    const action = button.dataset.action;

    if (!recipeId) {
        return;
    }

    if (action === "view") {

        openRecipeDetails(recipeId);

    }

    if (action === "favorite") {

        toggleFavorite(recipeId);

    }

}


// =========================================================
// 20. FETCH COMPLETE RECIPE DETAILS
// =========================================================

async function openRecipeDetails(recipeId) {

    if (detailRequestController) {
        detailRequestController.abort();
    }

    const controller = new AbortController();

    detailRequestController = controller;

    recipeModal.classList.add("show");

    document.body.style.overflow = "hidden";

    recipeDetails.innerHTML = `
        <div class="loading">
            <h3>Loading Recipe Details...</h3>
            <p>Please wait.</p>
        </div>
    `;

    try {

        const response = await fetch(
            `${API_BASE_URL}/lookup.php?i=${encodeURIComponent(recipeId)}`,
            { signal: controller.signal }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.meals) || data.meals.length === 0) {
            throw new Error("Recipe details not found.");
        }

        if (detailRequestController !== controller) {
            return;
        }

        displayRecipeDetails(data.meals[0]);

    } catch (error) {

        if (error.name === "AbortError") {
            return;
        }

        console.error("Recipe Details Error:", error);

        recipeDetails.innerHTML = `
            <div class="error-message">
                <h3>Unable to Load Recipe</h3>
                <p>Please close the window and try again.</p>
            </div>
        `;

    } finally {

        if (detailRequestController === controller) {
            detailRequestController = null;
        }

    }

}


// =========================================================
// 21. DISPLAY COMPLETE RECIPE DETAILS
// =========================================================

function displayRecipeDetails(recipe) {

    // Extract ingredients and measurements.
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {

        const ingredient = recipe[`strIngredient${i}`]?.trim();

        const measure = recipe[`strMeasure${i}`]?.trim();

        if (ingredient) {

            ingredients.push({
                ingredient,
                measure: measure || ""
            });

        }

    }

    // Generate ingredient HTML.
    const ingredientHTML = ingredients.length > 0

        ? ingredients.map(item => `

            <li>
                <strong>${escapeHTML(item.measure)}</strong>
                ${escapeHTML(item.ingredient)}
            </li>

        `).join("")

        : "<li>Ingredient information unavailable.</li>";


    // Format cooking instructions.
    const instructions = (recipe.strInstructions || "")
        .trim()
        .split(/\r?\n/)
        .filter(step => step.trim());


    const instructionHTML = instructions.length > 0

        ? instructions.map((step, index) => `

            <p class="instruction-step">
                <strong>Step ${index + 1}:</strong>
                ${escapeHTML(step)}
            </p>

        `).join("")

        : "<p>Cooking instructions unavailable.</p>";


    // Validate external links.
    const sourceLink = getSafeExternalURL(recipe.strSource);

    const youtubeLink = getSafeExternalURL(recipe.strYoutube);


    // Check favorite status.
    const isFavorite = favoritesData.some(
        favorite => favorite.idMeal === recipe.idMeal
    );


    // Generate modal content.
    recipeDetails.innerHTML = `

        <div class="recipe-detail-content">

            <img
                src="${getSafeImageURL(recipe.strMealThumb)}"
                alt="${escapeHTML(recipe.strMeal)}"
                class="detail-image"
            >

            <h2>${escapeHTML(recipe.strMeal)}</h2>

            <div class="recipe-meta">

                <span>
                    Category: ${escapeHTML(recipe.strCategory || "N/A")}
                </span>

                <span>
                    Cuisine: ${escapeHTML(recipe.strArea || "N/A")}
                </span>

            </div>

            <button
                type="button"
                class="favorite-btn modal-favorite-btn"
                data-action="favorite"
                data-id="${escapeHTML(recipe.idMeal)}"
                aria-pressed="${isFavorite}"
            >
                ${isFavorite ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
            </button>

            <section class="detail-section">

                <h3>🥗 Ingredients & Measurements</h3>

                <ul class="ingredient-list">
                    ${ingredientHTML}
                </ul>

            </section>

            <section class="detail-section">

                <h3>👨‍🍳 Cooking Instructions</h3>

                <div class="instructions-list">
                    ${instructionHTML}
                </div>

            </section>

            <div class="recipe-external-links">

                ${sourceLink ? `

                    <a
                        href="${sourceLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Original Recipe
                    </a>

                ` : ""}

                ${youtubeLink ? `

                    <a
                        href="${youtubeLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Watch YouTube Tutorial
                    </a>

                ` : ""}

            </div>

        </div>

    `;

}


// =========================================================
// 22. CLOSE RECIPE DETAILS MODAL
// =========================================================

function closeRecipeModal() {

    if (detailRequestController) {

        detailRequestController.abort();

        detailRequestController = null;

    }

    recipeModal.classList.remove("show");

    document.body.style.overflow = "";

}


// =========================================================
// 23. LOAD FAVORITES FROM LOCAL STORAGE
// =========================================================

function loadFavorites() {

    try {

        const storedFavorites = localStorage.getItem(
            FAVORITES_STORAGE_KEY
        );

        if (!storedFavorites) {
            return [];
        }

        const parsedFavorites = JSON.parse(storedFavorites);

        if (!Array.isArray(parsedFavorites)) {
            return [];
        }

        // Keep only valid recipe records with unique IDs.
        const uniqueFavorites = new Map();

        parsedFavorites.forEach(recipe => {

            if (
                recipe &&
                typeof recipe === "object" &&
                recipe.idMeal
            ) {

                uniqueFavorites.set(
                    String(recipe.idMeal),
                    recipe
                );

            }

        });

        return Array.from(uniqueFavorites.values());

    } catch (error) {

        console.error("Unable to load favorites:", error);

        return [];

    }

}


// =========================================================
// 24. SAVE FAVORITES TO LOCAL STORAGE
// =========================================================

function saveFavorites() {

    try {

        localStorage.setItem(
            FAVORITES_STORAGE_KEY,
            JSON.stringify(favoritesData)
        );

        return true;

    } catch (error) {

        console.error("Unable to save favorites:", error);

        resultsMessage.textContent =
            "Unable to save favorites. Browser storage may be full or unavailable.";

        return false;

    }

}


// =========================================================
// 25. TOGGLE FAVORITE STATUS
// =========================================================

function toggleFavorite(recipeId) {

    const existingIndex = favoritesData.findIndex(
        recipe => recipe.idMeal === recipeId
    );

    if (existingIndex !== -1) {

        // Remove existing favorite.
        const removedRecipe = favoritesData[existingIndex];

        favoritesData.splice(existingIndex, 1);

        if (!saveFavorites()) {

            favoritesData.splice(existingIndex, 0, removedRecipe);

            return;

        }

        resultsMessage.textContent =
            "Recipe removed from your favorites.";

    } else {

        // Find recipe in current results.
        const selectedRecipe = recipesData.find(
            recipe => recipe.idMeal === recipeId
        );

        if (!selectedRecipe) {

            console.error("Recipe not found:", recipeId);

            return;

        }

        favoritesData.push(selectedRecipe);

        if (!saveFavorites()) {

            favoritesData.pop();

            return;

        }

        resultsMessage.textContent =
            "Recipe added to your favorites! ❤️";

    }

    // Refresh recipe cards and favorites.
    displayRecipes(recipesData);

    displayFavorites();

    // Refresh the modal favorite button if it is showing this recipe.
    if (
        recipeModal.classList.contains("show") &&
        recipeDetails.querySelector(
            `.modal-favorite-btn[data-id="${CSS.escape(recipeId)}"]`
        )
    ) {

        const isFavorite = favoritesData.some(
            recipe => recipe.idMeal === recipeId
        );

        const modalButton = recipeDetails.querySelector(
            ".modal-favorite-btn"
        );

        modalButton.textContent = isFavorite
            ? "♥ Remove from Favorites"
            : "♡ Add to Favorites";

        modalButton.setAttribute("aria-pressed", String(isFavorite));

    }

}


// =========================================================
// 26. DISPLAY FAVORITES
// =========================================================

function displayFavorites() {

    if (!favoritesGrid) {
        return;
    }

    if (favoritesData.length === 0) {

        favoritesGrid.innerHTML = "";

        return;

    }

    favoritesGrid.innerHTML = favoritesData.map(recipe => {

        const id = escapeHTML(recipe.idMeal || "");

        const name = escapeHTML(
            recipe.strMeal || "Untitled Recipe"
        );

        const image = getSafeImageURL(recipe.strMealThumb);

        const category = escapeHTML(
            recipe.strCategory || "See recipe details"
        );

        const area = escapeHTML(
            recipe.strArea || "See recipe details"
        );

        return `

            <article class="recipe-card" data-id="${id}">

                <img
                    src="${image}"
                    alt="${name}"
                    loading="lazy"
                >

                <div class="recipe-card-content">

                    <h3>${name}</h3>

                    <p>
                        <strong>Category:</strong> ${category}
                    </p>

                    <p>
                        <strong>Cuisine:</strong> ${area}
                    </p>

                    <div class="recipe-card-actions">

                        <button
                            type="button"
                            class="view-recipe-btn"
                            data-action="view"
                            data-id="${id}"
                        >
                            View Recipe
                        </button>

                        <button
                            type="button"
                            class="favorite-btn"
                            data-action="favorite"
                            data-id="${id}"
                        >
                            ♥ Remove
                        </button>

                    </div>

                </div>

            </article>

        `;

    }).join("");

}


// =========================================================
// 27. VALIDATE RECIPE IMAGE URL
// =========================================================

function getSafeImageURL(imageURL) {

    try {

        const url = new URL(imageURL);

        if (
            url.protocol === "https:" &&
            url.hostname === "www.themealdb.com"
        ) {

            return url.href;

        }

    } catch (error) {

        console.warn("Invalid recipe image URL:", imageURL);

    }

    return "https://placehold.co/600x400?text=Recipe+Image";

}


// =========================================================
// 28. VALIDATE EXTERNAL URL
// =========================================================

function getSafeExternalURL(link) {

    if (!link) {
        return "";
    }

    try {

        const url = new URL(link);

        if (
            url.protocol === "https:" ||
            url.protocol === "http:"
        ) {

            return url.href;

        }

    } catch (error) {

        console.warn("Invalid external URL:", link);

    }

    return "";

}


// =========================================================
// 29. HTML SECURITY HELPER
// =========================================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"

        };

        return entities[character];

    });

}


// =========================================================
// 30. APPLICATION READY
// =========================================================

console.log(
    "Recipe Finder: Complete application script loaded successfully."
);
