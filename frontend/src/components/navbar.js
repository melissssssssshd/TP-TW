import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function NavBar({ menu = [], panierCount = 0 }) {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleToggle = () => setIsCollapsed(!isCollapsed);
  const closeMenu = () => setIsCollapsed(true);

  return (
    <nav className="navbar navbar-expand-lg navbar-pink">
      <div className="container">
        <Link className="navbar-brand" to="/home" onClick={closeMenu}>
          Melyshop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNav"
          aria-expanded={!isCollapsed}
          aria-label="Toggle navigation"
          onClick={handleToggle}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${!isCollapsed ? "show" : ""}`}
          id="mainNav"
        >
          <ul className="navbar-nav ms-auto m-2 mb-2 mb-lg-0">
            {Array.isArray(menu) &&
              menu.map((item) => (
                <li className="nav-item" key={item.url}>
                  <NavLink
                    className="nav-link"
                    to={item.url}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
          </ul>

          <div className="d-flex align-items-center">
            <Link
              to="/monpanier"
              className="btn btn-light position-relative"
              onClick={closeMenu}
            >
              Panier
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {panierCount}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
