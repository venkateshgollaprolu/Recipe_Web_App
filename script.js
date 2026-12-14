
/* =========================================
   RECIPE FINDER - JAVASCRIPT
   Stage 06: Dynamic Recipe Cards
   ========================================= */

// ---------- 1. API CONFIGURATION ----------

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";


// ---------- 2. SELECT HTML ELEMENTS ----------

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsMessage = document.getElementById("results-message");
const recipeGrid = document.getElementById("recipe-grid");


// ---------- 3. APPLICATION DATA ----------

let recipesData = [];
let currentRequestController = null;


// ---------- 4. INITIALIZE APPLICATION ----------

document.addEventListener("DOMContentLoaded", () => {

    if (!searchForm || !searchInput || !resultsMessage || !recipeGrid) {
        console.error("Recipe Finder: Required HTML elements are missing.");
        return;
    }

    resultsMessage.textContent =
        "Discover delicious recipes. Enter a recipe name to get started!";

    searchForm.addEventListener("submit", handleSearch);

    recipeGrid.addEventListener("click", handleRecipeCardClick);

    console.log("Recipe Finder initialized successfully.");

});


// ---------- 5. HANDLE SEARCH FORM ----------

async function handleSearch(event) {

    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        resultsMessage.textContent =
            "Please enter a recipe name to search.";

        searchInput.focus();
        return;
    }

    await searchRecipes(searchTerm);

}


// ---------- 6. FETCH RECIPES FROM API ----------

async function searchRecipes(searchTerm) {

    if (currentRequestController) {
        currentRequestController.abort();
    }

    const controller = new AbortController();
    currentRequestController = controller;

    resultsMessage.textContent =
        `Searching recipes for "${searchTerm}"...`;

    recipeGrid.innerHTML = `
        <div class="loading">
            <h3>Finding Recipes...</h3>
            <p>Please wait while we connect to TheMealDB.</p>
        </div>
    `;

    const requestURL =
        `${API_BASE_URL}/search.php?s=${encodeURIComponent(searchTerm)}`;

    try {

        const response = await fetch(requestURL, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!data || !("meals" in data)) {
            throw new Error("Unexpected API response format.");
        }

        recipesData = Array.isArray(data.meals) ? data.meals : [];

        if (recipesData.length > 0) {

            resultsMessage.textContent =
                `Found ${recipesData.length} recipe(s) for "${searchTerm}".`;

            displayRecipes(recipesData);

        } else {

            resultsMessage.textContent =
                `No recipes found for "${searchTerm}".`;

            recipeGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No Recipes Found</h3>
                    <p>Try searching with a different recipe name.</p>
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


// ---------- 7. DISPLAY DYNAMIC RECIPE CARDS ----------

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
        const name = escapeHTML(recipe.strMeal || "Untitled Recipe");
        const image = getSafeImageURL(recipe.strMealThumb);
        const category = escapeHTML(recipe.strCategory || "Uncategorized");
        const area = escapeHTML(recipe.strArea || "Unknown Cuisine");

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
                            ♡ Favorite
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");

}


// ---------- 8. HANDLE RECIPE CARD BUTTONS ----------

function handleRecipeCardClick(event) {

    const button = event.target.closest("button[data-action]");

    if (!button || !recipeGrid.contains(button)) {
        return;
    }

    const recipeId = button.dataset.id;
    const action = button.dataset.action;

    if (action === "view") {

        resultsMessage.textContent =
            "Recipe details will be implemented in Stage 07.";

    }

    if (action === "favorite") {

        resultsMessage.textContent =
            "Favorites functionality will be implemented in Stage 11.";

    }

    console.log(`Selected action: ${action}, Recipe ID: ${recipeId}`);

}


// ---------- 9. VALIDATE RECIPE IMAGE URL ----------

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


// ---------- 10. HTML SECURITY HELPER ----------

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


console.log("Recipe Finder: Dynamic recipe cards loaded.");
