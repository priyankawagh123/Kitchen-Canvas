import { Link } from "react-router-dom";
import kitchenCanvasLogo from "../assets/kitchen-canvas-logo.webp";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row gy-4">
          {/* Brand Section */}
          <div className="col-lg-4 col-md-6">
            <Link
              to="/"
              className="footer-logo"
              aria-label="Kitchen Canvas Home"
            >
              <span className="brand-logo-crop footer-brand-logo">
                <img
                  src={kitchenCanvasLogo}
                  alt="Kitchen Canvas — Create. Cook. Celebrate."
                  className="brand-logo-img"
                />
              </span>
            </Link>

            <p className="footer-description">
              Create. Cook. Celebrate. Discover delicious recipes, explore new
              flavors, and bring happiness to your kitchen.
            </p>

            <div className="footer-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="footer-heading">Quick Links</h5>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/recipes">Categories</Link></li>
              <li><Link to="/#recipes">Popular Recipes</Link></li>
              <li><Link to="/#about">About Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Explore Recipes</h5>

            <ul className="footer-links">
              <li><Link to="/recipes?category=Breakfast">Breakfast</Link></li>
              <li><Link to="/recipes?category=Pasta">Pasta</Link></li>
              <li><Link to="/recipes?category=Vegetarian">Vegetarian</Link></li>
              <li><Link to="/recipes?category=Dessert">Desserts</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Get In Touch</h5>

            <p className="footer-contact">
              Have a question or recipe suggestion?
            </p>

            <a href="mailto:hello@kitchencanvas.com" className="footer-email">
              hello@kitchencanvas.com
            </a>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Kitchen Canvas. All Rights Reserved.</p>

          <p>
            Made with <span className="heart">♥</span> for food lovers
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
