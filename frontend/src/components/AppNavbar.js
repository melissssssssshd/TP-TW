import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { selectCartItemCount } from '../store/slices/cartSlice';

// Composant pour gérer les liens de navigation avec état actif
const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <li className={`nav-item ${isActive ? 'active' : ''}`}>
      <Link 
        className={`nav-link ${isActive ? 'active fw-bold' : ''}`} 
        to={to}
      >
        {children}
        {isActive && <span className="visually-hidden">(actuel)</span>}
      </Link>
    </li>
  );
};

const AppNavbar = () => {
  const cartItemCount = useAppSelector(selectCartItemCount);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Boutique de Fleurs
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <NavLink to="/">Accueil</NavLink>
            <NavLink to="/bouquets">Bouquets</NavLink>
            <NavLink to="/fleurs">Fleurs</NavLink>
            <NavLink to="/mon-compte">Mon Compte</NavLink>
          </ul>
          <div className="ms-3">
            <Link to="/panier" className="btn btn-outline-light position-relative">
              <i className="bi bi-cart"></i> Panier
              {cartItemCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartItemCount}
                  <span className="visually-hidden">articles dans le panier</span>
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
