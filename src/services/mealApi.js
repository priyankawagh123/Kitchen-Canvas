const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Calculate difficulty using API ingredients
export const getDifficulty = (recipe) => {
  let count = 0;

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe?.[`strIngredient${i}`];

    if (ingredient && ingredient.trim()) {
      count++;
    }
  }

  if (count === 0) return null;
  if (count <= 5) return "Easy";
  if (count <= 10) return "Medium";

  return "Hard";
};

// Search recipes by name
export const searchMeals = async (searchTerm) => {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(searchTerm)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recipes");
  }

  const data = await response.json();
  return data.meals || [];
};

// Get all recipe categories with images and descriptions
export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories.php`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data = await response.json();
  return data.categories || [];
};

// Get full recipe details by ID
export const getRecipeById = async (id) => {
  const response = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recipe details");
  }

  const data = await response.json();

  if (!data.meals || !data.meals[0]) {
    throw new Error("Recipe not found");
  }

  return data.meals[0];
};

// Get recipes for a single category
export const getRecipesByCategory = async (category) => {
  const response = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category recipes");
  }

  const data = await response.json();
  const meals = data.meals || [];

  // filter.php omits strCategory, so attach it for recipe cards
  return meals.map((meal) => ({
    ...meal,
    strCategory: category,
  }));
};

// Get featured recipes with full details from diverse categories
export const getFeaturedRecipes = async () => {
  const categories = ["Breakfast", "Pasta", "Dessert"];

  const picks = await Promise.all(
    categories.map(async (category) => {
      const meals = await getRecipesByCategory(category);
      return meals[0] || null;
    })
  );

  const validPicks = picks.filter(Boolean);

  // Fetch full details so Home cards display real cuisine and difficulty
  const detailedRecipes = await Promise.all(
    validPicks.map(async (meal) => {
      try {
        return await getRecipeById(meal.idMeal);
      } catch {
        return meal;
      }
    })
  );

  return detailedRecipes;
};
