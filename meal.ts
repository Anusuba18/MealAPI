type Meal = {
    idMeal: string;
    strMeal: string;
    strCategory: string;
    strArea: string;
};

async function fetchMeal(mealName: string): Promise<void> {
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.meals) {
        console.log("Meal not found");
        return;
    }

    const meal: Meal = data.meals[0];

    console.log("Meal Name:", meal.strMeal);
    console.log("Category:", meal.strCategory);
    console.log("Area:", meal.strArea);
}

fetchMeal("Arrabiata");
fetchMeal("Chicken");