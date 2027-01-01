import { Link, NavLink } from "react-router-dom";
import kitchenCanvasLogo from "../assets/kitchen-canvas-logo.webp";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white py-1 shadow-sm sticky-top">
      <div className="container">
        {/* Brand Logo */}
        <Link
          className="navbar-brand d-flex align-items-center py-0"
          to="/"
          aria-label="Kitchen Canvas Home"
        >
          <span className="brand-logo-crop navbar-brand-logo">
            <img
              src={kitchenCanvasLogo}
              alt="Kitchen Canvas — Create. Cook. Celebrate."
              className="brand-logo-img"
            />
          </span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/recipes"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                Recipes
              </NavLink>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/#categories">
                Categories
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/#about">
                About
              </Link>
            </li>
          </ul>

          {/* Explore Button */}
          <Link to="/recipes" className="btn btn-warning rounded-pill px-4">
            Explore Recipes →
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
