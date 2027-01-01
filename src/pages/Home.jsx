import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getDifficulty,
  getFeaturedRecipes,
  searchMeals,
} from "../services/mealApi";

function Home() {
  const categories = [
    { name: "Breakfast", apiCategory: "Breakfast", icon: "🍳", count: "Explore Recipes" },
    { name: "Pasta", apiCategory: "Pasta", icon: "🍝", count: "Explore Recipes" },
    { name: "Vegetarian", apiCategory: "Vegetarian", icon: "🥗", count: "Explore Recipes" },
    { name: "Desserts", apiCategory: "Dessert", icon: "🍰", count: "Explore Recipes" },
  ];

  // API states
  const [recipes, setRecipes] = useState([]);
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Display only 3 recipes initially on the Home page
  const displayedRecipes = recipes.slice(0, 3);

  // Load initial recipes from TheMealDB
  useEffect(() => {
    let ignore = false;

    const loadFeaturedRecipes = async () => {
      try {
        setLoading(true);
        
        setError("");
        setHasSearched(false);

        const data = await getFeaturedRecipes();

        if (!ignore) {
          setFeaturedRecipes(data);
          setRecipes(data);
        }
      } catch {
        if (!ignore) {
          setError("Unable to load recipes. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadFeaturedRecipes();

    return () => {
      ignore = true;
    };
  }, []);

  // Fetch recipes from API
  const fetchRecipes = async (query) => {
    try {
      setLoading(true);
      setError("");
      setHasSearched(true);
      setSubmittedSearch(query);

      const data = await searchMeals(query);

      setRecipes(data);
    } catch {
      setError("Unable to load recipes. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  // Search form
  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();

    if (!trimmed) {
      setError("Please enter a recipe name.");
      return;
    }

    fetchRecipes(trimmed);

    document.getElementById("recipes")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleResetSearch = () => {
    setSearchTerm("");
    setSubmittedSearch("");
    setHasSearched(false);
    setError("");
    setRecipes(featuredRecipes);
  };

  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="hero-section py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="hero-badge">
                🍽️ Discover your next favorite meal
              </span>

              <h1 className="hero-title mt-4">
                Cook something
                <br />
                <span>delicious today.</span>
              </h1>

              <p className="hero-description mt-3">
                Discover easy and delicious recipes for every occasion.
                Bring more joy to your kitchen, one dish at a time.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/recipes" className="btn btn-primary-custom">
                  Explore Recipes <span>→</span>
                </Link>

                <a href="#categories" className="btn btn-outline-custom">
                  Browse Categories
                </a>
              </div>

              <div className="hero-stats d-flex flex-wrap gap-4 mt-5">
                <div>
                  <h4>50+</h4>
                  <p>Easy Recipes</p>
                </div>

                <div>
                  <h4>14</h4>
                  <p>Food Categories</p>
                </div>

                <div>
                  <h4>100%</h4>
                  <p>Made with Love</p>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="hero-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
                  alt="A colorful and delicious healthy meal"
                  className="img-fluid hero-image"
                />

                <div className="hero-floating-card">
                  <span>🍲</span>
                  <div>
                    <h6>Made with Love</h6>
                    <p>Simple recipes, happy moments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Search Section ===== */}
      <section className="container search-section">
        <form className="search-box" onSubmit={handleSearch}>
          <span className="search-icon">🔍</span>

          <input
            type="search"
            className="form-control"
            placeholder="Search pasta, chicken, pizza..."
            aria-label="Search recipes"
            value={searchTerm}
            onChange={(event) => {
              const value = event.target.value;
              setSearchTerm(value);
              if (error) setError("");
              if (!value.trim() && hasSearched) {
                handleResetSearch();
              }
            }}
          />

          <button
            type="submit"
            className="btn btn-primary-custom"
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
      </section>

      {/* ===== Categories Section ===== */}
      <section className="container py-5" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-subtitle">
              WHAT ARE YOU CRAVING?
            </span>
            <h2>Explore Categories</h2>
          </div>

          <Link to="/recipes" className="text-link">
            View All Categories →
          </Link>
        </div>

        <div className="row g-4 mt-2">
          {categories.map((category) => (
            <div className="col-6 col-md-3" key={category.name}>
              <Link
                to={`/recipes?category=${encodeURIComponent(category.apiCategory)}`}
                className="category-link"
              >
                <div className="category-card">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h5>{category.name}</h5>
                  <p>{category.count}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Popular Recipes / API Results ===== */}
      <section className="recipes-section py-5" id="recipes">
        <div className="container py-3">
          <div className="section-heading">
            <div>
              <span className="section-subtitle">
                HANDPICKED FOR YOU
              </span>

              <h2>
                {hasSearched && submittedSearch
                  ? `Results for "${submittedSearch}"`
                  : "Popular Recipes"}
              </h2>

              <p className="section-description">
                Discover delicious recipes from around the world.
              </p>
            </div>

            {hasSearched ? (
              <button
                type="button"
                className="btn btn-link text-link p-0"
                onClick={handleResetSearch}
              >
                Reset Search ×
              </button>
            ) : (
              <Link to="/recipes" className="text-link">
                Explore Categories →
              </Link>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-5">
              <div
                className="spinner-border text-warning"
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Finding delicious recipes...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="alert alert-warning mt-4">
              {error}
            </div>
          )}

          {/* Recipe Cards */}
          {!loading && !error && recipes.length > 0 && (
            <>
              <div className="row g-4 mt-3">
                {displayedRecipes.map((recipe) => {
                  const difficulty = getDifficulty(recipe);

                  return (
                    <div
                      className="col-md-6 col-lg-4"
                      key={recipe.idMeal}
                    >
                      <div className="recipe-card">
                        <div className="recipe-image-wrapper">
                          <img
                            src={recipe.strMealThumb}
                            alt={recipe.strMeal}
                            className="recipe-image"
                          />

                          <span className="recipe-category">
                            {recipe.strCategory || "Recipe"}
                          </span>
                        </div>

                        <div className="recipe-card-body">
                          <h5>{recipe.strMeal}</h5>

                          <div className="recipe-meta">
                            <span>
                              🌍 {recipe.strArea || "International"}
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

              {/* Explore More Button -> opens Categories page */}
              <div className="text-center mt-5">
                <Link
                  to={
                    hasSearched && submittedSearch
                      ? `/recipes?search=${encodeURIComponent(submittedSearch)}`
                      : "/recipes"
                  }
                  className="btn btn-primary-custom"
                >
                  Explore More Recipes →
                </Link>
              </div>
            </>
          )}

          {/* No Results */}
          {!loading && !error && hasSearched && recipes.length === 0 && (
            <div className="text-center py-5">
              <div className="empty-icon mb-3">🍽️</div>
              <h4>No recipes found!</h4>
              <p className="text-muted">
                Try another recipe name, such as Chicken or Pasta.
              </p>
              <Link to="/recipes" className="btn btn-primary-custom mt-2">
                Explore Categories →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ===== About Section ===== */}
      <section className="container py-5" id="about">
        <div className="about-section row align-items-center g-5">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1000"
              alt="A cozy kitchen ready for cooking"
              className="img-fluid about-image"
            />
          </div>

          <div className="col-lg-6">
            <span className="section-subtitle">OUR STORY</span>

            <h2 className="about-title mt-3">
              Cooking is more than food.
              <span> It&apos;s an experience.</span>
            </h2>

            <p className="section-description mt-3">
              We believe that every meal tells a story.
              Explore simple recipes, discover new flavors, and make
              beautiful memories in your kitchen.
            </p>

            <Link to="/recipes" className="btn btn-primary-custom mt-3">
              Start Cooking →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Newsletter Section ===== */}
      <section className="container py-5">
        <div className="newsletter-section text-center">
          <span className="section-subtitle">
            A LITTLE SOMETHING DELICIOUS
          </span>

          <h2 className="mt-3">
            Get fresh recipes in your inbox!
          </h2>

          <p>
            Subscribe for delicious recipes and cooking inspiration.
          </p>

          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
              setNewsletterEmail("");
            }}
          >
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email address"
              aria-label="Email address"
              value={newsletterEmail}
              onChange={(event) => {
                setNewsletterEmail(event.target.value);
                if (subscribed) setSubscribed(false);
              }}
              required
            />

            <button type="submit" className="btn btn-primary-custom">
              Subscribe
            </button>
          </form>

          {subscribed && (
            <p className="newsletter-success mt-3 mb-0">
              🎉 Thank you for subscribing!
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
