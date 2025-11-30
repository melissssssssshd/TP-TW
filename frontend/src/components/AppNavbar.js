import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { selectCartItemCount } from '../store/slices/cartSlice';
import { logout } from '../store/slices/authSlice';
import { FaShoppingCart, FaUser, FaBars } from 'react-icons/fa';
import './Navbar.css';

// Lien de navigation personnalisé
const NavLink = ({ to, children, className = '' }) => {
  const location = useLocation();
  const isActive = location.pathname === to || 
                  (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <Link 
      to={to}
      className={`nav-link ${isActive ? 'active' : ''} ${className}`}
    >
      {children}
    </Link>
  );
};

const AppNavbar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cartItemCount = useAppSelector(selectCartItemCount);
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);
  const user = useAppSelector(state => state.auth.user);
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setShowMenu(false);
  };

  const toggleMenu = () => setShowMenu(!showMenu);
  const closeMenu = () => setShowMenu(false);

  return (
    <header className="navbar-minimalist">
      <Link to="/" className="nav-logo">
        Fleuriste
      </Link>

      <button className="menu-toggle" onClick={toggleMenu}>
        <FaBars />
      </button>

      <nav className={`nav-links ${showMenu ? 'active' : ''}`}>
        <NavLink to="/" onClick={closeMenu}>Accueil</NavLink>
        <NavLink to="/bouquets" onClick={closeMenu}>Bouquets</NavLink>
        <NavLink to="/fleurs" onClick={closeMenu}>Fleurs</NavLink>
        
        <div className="user-menu">
          <Link to="/panier" className="cart-icon" onClick={closeMenu}>
            <FaShoppingCart />
            {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
          </Link>

          {isAuthenticated ? (
            <div className="user-menu" onMouseEnter={() => setShowDropdown(true)} onMouseLeave={() => setShowDropdown(false)}>
              <div className="user-avatar">
                {user?.firstName?.[0] || <FaUser />}
              </div>
              {showDropdown && (
                <div className="dropdown-menu">
                  <Link to="/mon-compte" onClick={closeMenu}>Mon Compte</Link>
                  <button onClick={handleLogout} className="logout-btn">Déconnexion</button>
                </div>
              )}
            </div>
          ) : (
            <NavLink to="/connexion" className="login-btn" onClick={closeMenu}>
              Connexion
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
};

export default AppNavbar;
