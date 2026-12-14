
/* =========================================
   RECIPE FINDER - JAVASCRIPT
   Stage 04: Recipe Search UI
   ========================================= */

// ---------- 1. SELECT HTML ELEMENTS ----------

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsMessage = document.getElementById("results-message");
const recipeGrid = document.getElementById("recipe-grid");


// ---------- 2. VALIDATE HTML ELEMENTS ----------

if (!searchForm || !searchInput || !resultsMessage || !recipeGrid) {
    console.error("Recipe Finder: Required HTML elements were not found.");
}


// ---------- 3. HANDLE SEARCH SUBMISSION ----------

if (searchForm && searchInput && resultsMessage && recipeGrid) {

    searchForm.addEventListener("submit", function (event) {

        // Prevent the browser from refreshing the page.
        event.preventDefault();

        // Read and clean the user's search input.
        const searchTerm = searchInput.value.trim();

        // Validate the search input.
        if (searchTerm === "") {
            resultsMessage.textContent = "Please enter a recipe name to search.";
            searchInput.focus();
            return;
        }

        // Display the submitted search term.
        resultsMessage.textContent =
            `You searched for "${searchTerm}". Recipe search will be available after API integration.`;

        // Clear previous content.
        recipeGrid.innerHTML = `
            <div class="empty-state">
                <h3>Search Ready!</h3>
                <p>Your search term: <strong>${escapeHTML(searchTerm)}</strong></p>
                <p>Live recipe results will appear here in the next development stage.</p>
            </div>
        `;

        console.log("Recipe search submitted:", searchTerm);

    });

}


// ---------- 4. PREVENT HTML INJECTION ----------

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function (character) {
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


// ---------- 5. INITIAL APPLICATION MESSAGE ----------

if (resultsMessage) {
    resultsMessage.textContent =
        "Discover delicious recipes. Enter a recipe name to get started!";
}

console.log("Recipe Finder: Search interface initialized successfully.");
