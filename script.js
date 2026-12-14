
/* =========================================
   RECIPE FINDER - JAVASCRIPT
   Stage 09: Cuisine Filtering
   ========================================= */

// ---------- 1. API CONFIGURATION ----------

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";


// ---------- 2. SELECT HTML ELEMENTS ----------

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsMessage = document.getElementById("results-message");
const recipeGrid = document.getElementById("recipe-grid");

const categoryList = document.getElementById("category-list");
const cuisineSelect = document.getElementById("cuisine-select");

const recipeModal = document.getElementById("recipe-modal");
const modalClose = document.getElementById("modal-close");
const recipeDetails = document.getElementById("recipe-details");


// ---------- 3. APPLICATION DATA ----------

let recipesData = [];
let currentRequestController = null;


// ---------- 4. INITIALIZE APPLICATION ----------

document.addEventListener("DOMContentLoaded", () => {

    if (
        !searchForm ||
        !searchInput ||
        !resultsMessage ||
        !recipeGrid ||
        !categoryList ||
        !cuisineSelect ||
        !recipeModal ||
        !modalClose ||
        !recipeDetails
    ) {
        console.error("Recipe Finder: Required HTML elements are missing.");
        return;
    }

    resultsMessage.textContent =
        "Discover delicious recipes. Search or explore by category and cuisine!";

    searchForm.addEventListener("submit", handleSearch);

    categoryList.addEventListener("click", handleCategoryClick);

    cuisineSelect.addEventListener("change", handleCuisineChange);

    recipeGrid.addEventListener("click", handleRecipeCardClick);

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

    // Load categories and cuisines.
    loadCategories();
    loadCuisines();

    console.log("Recipe Finder initialized successfully.");

});


// ---------- 5. LOAD CATEGORIES ----------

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
                Unable to load categories.
            </p>
        `;

    }

}


// ---------- 6. DISPLAY CATEGORY BUTTONS ----------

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


// ---------- 7. HANDLE CATEGORY SELECTION ----------

async function handleCategoryClick(event) {

    const button = event.target.closest("button[data-category]");

    if (!button || !categoryList.contains(button)) {
        return;
    }

    const selectedCategory = button.dataset.category;

    categoryList.querySelectorAll("button").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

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
                <p>Choose a category or cuisine to get started.</p>
            </div>
        `;

        return;
    }

    await filterByCategory(selectedCategory);

}


// ---------- 8. FILTER BY CATEGORY ----------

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


// ---------- 9. LOAD CUISINES FROM API ----------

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


// ---------- 10. DISPLAY CUISINE OPTIONS ----------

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


// ---------- 11. HANDLE CUISINE SELECTION ----------

async function handleCuisineChange() {

    const selectedCuisine = cuisineSelect.value;

    if (!selectedCuisine) {
        return;
    }

    // Remove active category selection.
    categoryList.querySelectorAll("button").forEach(button => {
        button.classList.remove("active");
    });

    searchInput.value = "";

    await filterByCuisine(selectedCuisine);

}


// ---------- 12. FILTER RECIPES BY CUISINE ----------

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


// ---------- 13. SHARED API FETCH FUNCTION ----------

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
                    <p>Try another category or cuisine.</p>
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


// ---------- 14. CANCEL PREVIOUS REQUEST ----------

function cancelCurrentRequest() {

    if (currentRequestController) {
        currentRequestController.abort();
        currentRequestController = null;
    }

}


// ---------- 15. HANDLE RECIPE SEARCH ----------

async function handleSearch(event) {

    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {

        resultsMessage.textContent =
            "Please enter a recipe name to search.";

        searchInput.focus();
        return;

    }

    categoryList.querySelectorAll("button").forEach(button => {
        button.classList.remove("active");
    });

    cuisineSelect.value = "";

    const requestURL =
        `${API_BASE_URL}/search.php?s=${encodeURIComponent(searchTerm)}`;

    await fetchAndDisplayRecipes(
        requestURL,
        `Searching for "${searchTerm}"...`,
        `Found {count} recipe(s) for "${searchTerm}".`,
        `No recipes found for "${searchTerm}".`
    );

}


// ---------- 16. DISPLAY RECIPE CARDS ----------

function displayRecipes(recipes) {

    if (!Array.isArray(recipes) || recipes.length === 0) {

        recipeGrid.innerHTML = `
            <div class="empty-state">No recipes available.</div>
        `;

        return;
    }

    recipeGrid.innerHTML = recipes.map(recipe => {

        const id = escapeHTML(recipe.idMeal || "");
        const name = escapeHTML(recipe.strMeal || "Untitled Recipe");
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

                    <p><strong>Category:</strong> ${category}</p>

                    <p><strong>Cuisine:</strong> ${area}</p>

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


// ---------- 17. HANDLE RECIPE CARD BUTTONS ----------

function handleRecipeCardClick(event) {

    const button = event.target.closest("button[data-action]");

    if (!button || !recipeGrid.contains(button)) {
        return;
    }

    const recipeId = button.dataset.id;
    const action = button.dataset.action;

    if (action === "view") {
        openRecipeDetails(recipeId);
    }

    if (action === "favorite") {
        resultsMessage.textContent =
            "Favorites functionality will be implemented in Stage 11.";
    }

}


// ---------- 18. FETCH FULL RECIPE DETAILS ----------

async function openRecipeDetails(recipeId) {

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
            `${API_BASE_URL}/lookup.php?i=${encodeURIComponent(recipeId)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.meals) || data.meals.length === 0) {
            throw new Error("Recipe details not found.");
        }

        displayRecipeDetails(data.meals[0]);

    } catch (error) {

        console.error("Recipe Details Error:", error);

        recipeDetails.innerHTML = `
            <div class="error-message">
                <h3>Unable to Load Recipe</h3>
                <p>Please try again.</p>
            </div>
        `;

    }

}


// ---------- 19. DISPLAY FULL RECIPE DETAILS ----------

function displayRecipeDetails(recipe) {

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

    const ingredientHTML = ingredients.length > 0
        ? ingredients.map(item => `
            <li>
                <strong>${escapeHTML(item.measure)}</strong>
                ${escapeHTML(item.ingredient)}
            </li>
        `).join("")
        : "<li>Ingredient information unavailable.</li>";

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

    const sourceLink = getSafeExternalURL(recipe.strSource);
    const youtubeLink = getSafeExternalURL(recipe.strYoutube);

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
                    <a href="${sourceLink}" target="_blank"
                       rel="noopener noreferrer">
                        View Original Recipe
                    </a>
                ` : ""}

                ${youtubeLink ? `
                    <a href="${youtubeLink}" target="_blank"
                       rel="noopener noreferrer">
                        Watch YouTube Tutorial
                    </a>
                ` : ""}

            </div>

        </div>

    `;

}


// ---------- 20. CLOSE RECIPE MODAL ----------

function closeRecipeModal() {

    recipeModal.classList.remove("show");
    document.body.style.overflow = "";

}


// ---------- 21. VALIDATE IMAGE URL ----------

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


// ---------- 22. VALIDATE EXTERNAL URL ----------

function getSafeExternalURL(link) {

    if (!link) {
        return "";
    }

    try {

        const url = new URL(link);

        if (url.protocol === "https:" || url.protocol === "http:") {
            return url.href;
        }

    } catch (error) {
        console.warn("Invalid external link:", link);
    }

    return "";

}


// ---------- 23. HTML SECURITY HELPER ----------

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


console.log("Recipe Finder: Cuisine filtering initialized.");
