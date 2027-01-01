import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  getCategories,
  getDifficulty,
  getRecipesByCategory,
  searchMeals,
} from "../services/mealApi";

function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "";
  const urlQuery = searchParams.get("search") || "";

  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [searchInput, setSearchInput] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingRecipes, setLoadingRecipes] = useState(false);
  const [error, setError] = useState("");

  // Keep input synced when URL query changes
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setSearchInput(urlQuery);
  }

  // Load all categories once
  useEffect(() => {
    let ignore = false;

    const loadCategories = async () => {
      try {
        setLoadingCategories(true);
        const data = await getCategories();
        if (!ignore) {
          setCategories(data);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load categories. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoadingCategories(false);
        }
      }
    };

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  // Load recipes when selected category or search query changes
  useEffect(() => {
    let ignore = false;

    const loadRecipes = async () => {
      if (!selectedCategory && !urlQuery) {
        setRecipes([]);
        setError("");
        return;
      }

      try {
        setLoadingRecipes(true);
        setError("");

        const data = urlQuery
          ? await searchMeals(urlQuery)
          : await getRecipesByCategory(selectedCategory);

        if (!ignore) {
          setRecipes(data);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load recipes. Please try again.");
          setRecipes([]);
        }
      } finally {
        if (!ignore) {
          setLoadingRecipes(false);
        }
      }
    };

    loadRecipes();

    return () => {
      ignore = true;
    };
  }, [selectedCategory, urlQuery]);

  const activeCategoryDetails = categories.find(
    (cat) => cat.strCategory.toLowerCase() === selectedCategory.toLowerCase()
  );

  const handleSelectCategory = (categoryName) => {
    if (!categoryName) {
      setSearchParams({});
      return;
    }

    setSearchParams({ category: categoryName });
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = searchInput.trim();

    if (!trimmed) {
      if (selectedCategory) {
        setSearchParams({ category: selectedCategory });
      } else {
        setSearchParams({});
      }
      return;
    }

    setSearchParams({ search: trimmed });
  };

  const truncateDescription = (text = "", maxLength = 95) => {
    const cleaned = text.replace(/\s+/g, " ").trim();
    if (cleaned.length <= maxLength) return cleaned;
    return `${cleaned.slice(0, maxLength).trim()}...`;
  };

  const isViewingRecipes = Boolean(selectedCategory || urlQuery);

  return (
    <main className="recipes-page">
      {/* ===== Page Banner ===== */}
      <section className="recipes-page-hero py-5">
        <div className="container">
          <div className="text-center mx-auto" style={{ maxWidth: "700px" }}>
            <span className="hero-badge mb-3">
              🍽️ Browse Every Flavor
            </span>

            <h1 className="recipes-page-title">
              Explore Recipe <span>Categories</span>
            </h1>

            <p className="hero-description mx-auto mt-3">
              Pick a category below to discover delicious meals, or search
              for any dish you are craving today.
            </p>

            <form className="search-box mt-4" onSubmit={handleSearch}>
              <span className="search-icon">🔍</span>

              <input
                type="search"
                className="form-control"
                placeholder="Search pasta, chicken, cake..."
                aria-label="Search recipes"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />

              <button
                type="submit"
                className="btn btn-primary-custom"
                disabled={loadingRecipes}
              >
                {loadingRecipes ? "Searching..." : "Search"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ===== Category Filter Pills ===== */}
      {categories.length > 0 && (
        <section className="container pt-4 pb-2">
          <div className="category-pills">
            <button
              type="button"
              className={`category-pill ${!isViewingRecipes ? "active" : ""}`}
              onClick={() => handleSelectCategory("")}
            >
              All Categories
            </button>

            {categories.map((cat) => {
              const isActive =
                !urlQuery &&
                selectedCategory.toLowerCase() ===
                  cat.strCategory.toLowerCase();

              return (
                <button
                  type="button"
                  key={cat.idCategory}
                  className={`category-pill ${isActive ? "active" : ""}`}
                  onClick={() => handleSelectCategory(cat.strCategory)}
                >
                  {cat.strCategory}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== Main Content ===== */}
      <section className="container py-5">
        {error && (
          <div className="alert alert-warning mb-4">
            {error}
          </div>
        )}

        {/* Loading Categories */}
        {loadingCategories && !isViewingRecipes && (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading categories...</p>
          </div>
        )}

        {/* All Categories Overview Grid */}
        {!isViewingRecipes && !loadingCategories && categories.length > 0 && (
          <>
            <div className="section-heading mb-4">
              <div>
                <span className="section-subtitle">CHOOSE A CATEGORY</span>
                <h2>All Food Categories ({categories.length})</h2>
              </div>

              <Link to="/" className="text-link">
                ← Back to Home
              </Link>
            </div>

            <div className="row g-4">
              {categories.map((cat) => (
                <div className="col-sm-6 col-md-4 col-lg-3" key={cat.idCategory}>
                  <button
                    type="button"
                    className="browse-category-card"
                    onClick={() => handleSelectCategory(cat.strCategory)}
                  >
                    <div className="browse-category-img-wrap">
                      <img
                        src={cat.strCategoryThumb}
                        alt={cat.strCategory}
                        className="browse-category-img"
                      />
                    </div>

                    <div className="browse-category-body">
                      <h5>{cat.strCategory}</h5>
                      <p>{truncateDescription(cat.strCategoryDescription)}</p>
                      <span className="recipe-link mt-auto">
                        Explore {cat.strCategory} →
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Selected Category or Search Recipes Grid */}
        {isViewingRecipes && (
          <>
            <div className="section-heading mb-4">
              <div>
                <span className="section-subtitle">
                  {urlQuery ? "SEARCH RESULTS" : "CATEGORY COLLECTION"}
                </span>

                <h2>
                  {urlQuery
                    ? `Results for "${urlQuery}"`
                    : `${selectedCategory} Recipes`}
                </h2>

                {!urlQuery && activeCategoryDetails?.strCategoryDescription && (
                  <p className="section-description mb-0" style={{ maxWidth: "700px" }}>
                    {truncateDescription(
                      activeCategoryDetails.strCategoryDescription,
                      180
                    )}
                  </p>
                )}
              </div>

              <button
                type="button"
                className="btn btn-outline-custom"
                onClick={() => handleSelectCategory("")}
              >
                ← All Categories
              </button>
            </div>

            {loadingRecipes && (
              <div className="text-center py-5">
                <div className="spinner-border text-warning" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Finding delicious recipes...</p>
              </div>
            )}

            {!loadingRecipes && !error && recipes.length > 0 && (
              <>
                <p className="text-muted mb-3">
                  Showing {recipes.length}{" "}
                  {recipes.length === 1 ? "recipe" : "recipes"}
                </p>

                <div className="row g-4">
                  {recipes.map((recipe) => {
                    const difficulty = getDifficulty(recipe);

                    return (
                      <div className="col-md-6 col-lg-4" key={recipe.idMeal}>
                        <div className="recipe-card">
                          <div className="recipe-image-wrapper">
                            <img
                              src={recipe.strMealThumb}
                              alt={recipe.strMeal}
                              className="recipe-image"
                            />

                            <span className="recipe-category">
                              {recipe.strCategory || selectedCategory || "Recipe"}
                            </span>
                          </div>

                          <div className="recipe-card-body d-flex flex-column">
                            <h5>{recipe.strMeal}</h5>

                            <div className="recipe-meta">
                              <span>
                                🌍 {recipe.strArea || selectedCategory || "Global"}
                              </span>

                              <span>
                                {difficulty ? `🥕 ${difficulty}` : "📖 Full Recipe"}
                              </span>
                            </div>

                            <Link
                              to={`/recipe/${recipe.idMeal}`}
                              className="recipe-link"
                            >
                              View Recipe <span>→</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {!loadingRecipes && !error && recipes.length === 0 && (
              <div className="text-center py-5">
                <div className="empty-icon mb-3">🍽️</div>
                <h4>No recipes found!</h4>
                <p className="text-muted">
                  Try another search term or browse a different category.
                </p>
                <button
                  type="button"
                  className="btn btn-primary-custom mt-2"
                  onClick={() => handleSelectCategory("")}
                >
                  Browse All Categories
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Recipes;
