
/* =========================================
   RECIPE FINDER - JAVASCRIPT
   Stage 05: TheMealDB API Integration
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

    // Cancel an earlier search if it is still running.
    if (currentRequestController) {
        currentRequestController.abort();
    }

    currentRequestController = new AbortController();

    const signal = currentRequestController.signal;

    // Display loading feedback.
    resultsMessage.textContent =
        `Searching recipes for "${searchTerm}"...`;

    recipeGrid.innerHTML = `
        <div class="loading">
            <h3>Finding Recipes...</h3>
            <p>Please wait while we connect to TheMealDB.</p>
        </div>
    `;

    // Encode the search term safely for the URL.
    const requestURL =
        `${API_BASE_URL}/search.php?s=${encodeURIComponent(searchTerm)}`;

    try {

        // Send HTTP GET request.
        const response = await fetch(requestURL, { signal });

        // Check HTTP response status.
        if (!response.ok) {
            throw new Error(
                `API request failed with status ${response.status}`
            );
        }

        // Convert response into JavaScript object.
        const data = await response.json();

        // Validate API response.
        if (!data || !("meals" in data)) {
            throw new Error("Unexpected API response format.");
        }

        // Store recipe information.
        recipesData = Array.isArray(data.meals) ? data.meals : [];

        // Handle successful search results.
        if (recipesData.length > 0) {

            resultsMessage.textContent =
                `Found ${recipesData.length} recipe(s) for "${searchTerm}".`;

            recipeGrid.innerHTML = `
                <div class="empty-state">
                    <h3>API Connection Successful!</h3>
                    <p>We found ${recipesData.length} matching recipes.</p>
                    <p>Recipe cards will be displayed in the next stage.</p>
                </div>
            `;

            console.log("Recipes retrieved successfully:", recipesData);

        } else {

            resultsMessage.textContent =
                `No recipes found for "${searchTerm}". Try another search.`;

            recipeGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No Recipes Found</h3>
                    <p>Try searching with a different recipe name.</p>
                </div>
            `;

            console.log("No matching recipes found.");

        }

    } catch (error) {

        // Ignore requests cancelled by a newer search.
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

        // Clear only the controller belonging to this request.
        if (currentRequestController && signal === currentRequestController.signal) {
            currentRequestController = null;
        }

    }

}


// ---------- 7. HTML SECURITY HELPER ----------

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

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

console.log("TheMealDB API integration script loaded.");
