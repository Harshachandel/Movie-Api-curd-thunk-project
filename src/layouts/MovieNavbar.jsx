import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

const MovieNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="movie-navbar">
      <div className="nav-container">
        <h2 className="nav-logo">🎬 MovieHub</h2>

        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              Add Movie
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/moiveView"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              Movie List
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/moiveCategory"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              Genre Category
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/movieSingleView"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              Single View
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default MovieNavbar;
