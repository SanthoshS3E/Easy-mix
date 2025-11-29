import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "./assets/logo.jpeg";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="Logo" className="logo" />
        <h2 className="brand">EaseMix Batter</h2>
      </div>

      <button
        type="button"
        aria-label="Toggle navigation menu"
        className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
        onClick={toggleMenu}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className={`nav-links ${isMenuOpen ? "open" : ""}`}>
        <li>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/products" onClick={closeMenu}>
            Products
          </Link>
        </li>
        <li>
          <Link to="/offers" onClick={closeMenu}>
            Offers
          </Link>
        </li>
        <li>
          <Link to="/feedback" onClick={closeMenu}>
            Feedback
          </Link>
        </li>
        <li>
          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
