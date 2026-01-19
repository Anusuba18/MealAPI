const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

async function fetchMealByName(name: string) {
    const res = await fetch(`${BASE_URL}/search.php?s=${name}`);
    const data = await res.json();
    console.log("By Name:", data.meals);
}

async function fetchMealByFirstLetter(letter: string) {
    const res = await fetch(`${BASE_URL}/search.php?f=${letter}`);
    const data = await res.json();
    console.log("By First Letter:", data.meals);
}

async function fetchMealById(id: string) {
    const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await res.json();
    console.log("By ID:", data.meals[0]);
}

async function fetchMealByCategory(category: string) {
    const res = await fetch(`${BASE_URL}/filter.php?c=${category}`);
    const data = await res.json();
    console.log("By Category:", data.meals);
}

async function fetchMealByArea(area: string) {
    const res = await fetch(`${BASE_URL}/filter.php?a=${area}`);
    const data = await res.json();
    console.log("By Area:", data.meals);
}

/* 6. Filter meals by ingredient */
async function fetchMealByIngredient(ingredient: string) {
    const res = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
    const data = await res.json();
    console.log("By Ingredient:", data.meals);
}

/* 7. Get random meal */
async function fetchRandomMeal() {
    const res = await fetch(`${BASE_URL}/random.php`);
    const data = await res.json();
    console.log("Random Meal:", data.meals[0]);
}

fetchMealByName("Arrabiata");
fetchMealByFirstLetter("a");
fetchMealById("52771");
fetchMealByCategory("Seafood");
fetchMealByArea("Italian");
fetchMealByIngredient("chicken");
fetchRandomMeal();
