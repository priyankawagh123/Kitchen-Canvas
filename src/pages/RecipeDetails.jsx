import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getDifficulty, getRecipeById } from "../services/mealApi";

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const meal = await getRecipeById(id);

        if (!ignore) {
          setRecipe(meal);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load recipe details. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchRecipe();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading recipe...</p>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="container text-center py-5">
        <div className="alert alert-warning d-inline-block px-4">
          {error || "Recipe not found."}
        </div>
        <div className="mt-3">
          <Link to="/recipes" className="btn btn-primary-custom">
            Browse Categories
          </Link>
        </div>
      </div>
    );
  }

  // Get all ingredients and measurements from API
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient.trim(),
        measure: measure ? measure.trim() : "",
      });
    }
  }

  const instructionParagraphs = (recipe.strInstructions || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const difficulty = getDifficulty(recipe);
  const backPath = recipe.strCategory
    ? `/recipes?category=${encodeURIComponent(recipe.strCategory)}`
    : "/recipes";

  return (
    <div className="container py-5 recipe-details-page">
      <div className="d-flex flex-wrap gap-2 mb-4">
        <Link to={backPath} className="btn btn-outline-custom">
          ← Back to {recipe.strCategory || "Recipes"}
        </Link>

        <Link to="/" className="btn btn-link text-link align-self-center">
          Home
        </Link>
      </div>

      <div className="row g-5 align-items-start">
        {/* Recipe Image */}
        <div className="col-lg-5">
          <div className="recipe-detail-image-wrap">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="img-fluid rounded-4 shadow-sm w-100"
            />
          </div>
        </div>

        {/* Recipe Information */}
        <div className="col-lg-7">
          <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="recipe-detail-badge">
              {recipe.strCategory}
            </span>

            {recipe.strArea && (
              <span className="recipe-detail-meta-pill">
                🌍 {recipe.strArea}
              </span>
            )}

            {difficulty && (
              <span className="recipe-detail-meta-pill">
                🥕 {difficulty}
              </span>
            )}
          </div>

          <h1 className="fw-bold recipe-detail-title mb-3">
            {recipe.strMeal}
          </h1>

          <hr className="my-4" />

          <h4 className="fw-bold recipe-detail-heading mb-3">
            Ingredients ({ingredients.length})
          </h4>

          <ul className="list-group recipe-ingredients-list mb-4">
            {ingredients.map((item, index) => (
              <li
                key={`${item.name}-${index}`}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span className="fw-medium">{item.name}</span>
                <span className="text-muted">{item.measure}</span>
              </li>
            ))}
          </ul>

          <h4 className="fw-bold recipe-detail-heading mb-3">Instructions</h4>

          <div className="recipe-instructions">
            {instructionParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {recipe.strYoutube && (
            <a
              href={recipe.strYoutube}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary-custom mt-3"
            >
              ▶ Watch Recipe Video
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
