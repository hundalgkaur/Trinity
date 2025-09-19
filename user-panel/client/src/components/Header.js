import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const { isLoggedIn, userRole, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="hamburger-menu" onClick={toggleNav}> {/* Moved Hamburger button */}
          <i className="material-icons">
            {isNavOpen ? 'close' : 'menu'}
          </i>
        </button>
        <Link to="/" className="navbar-brand">
          <i className="material-icons logo-icon">business_center</i>
          <span className="logo-text">Trinity Placements</span>
        </Link>
        <nav className={`main-nav ${isNavOpen ? 'open' : ''}`}> {/* Apply 'open' class */}
          <ul className="nav-links">
            <li><Link to="/" onClick={() => setIsNavOpen(false)}>Home</Link></li>
            <li><Link to="/jobs" onClick={() => setIsNavOpen(false)}>Jobs</Link></li>
            <li><Link to="/services" onClick={() => setIsNavOpen(false)}>Services</Link></li>
            <li><Link to="/about" onClick={() => setIsNavOpen(false)}>About</Link></li>
            <li><Link to="/contact" onClick={() => setIsNavOpen(false)}>Contact</Link></li>
            {isLoggedIn && (userRole === 'jobseeker' || userRole === 'employer' || userRole === 'admin') && (
              <li>
                <Link to={userRole === 'jobseeker' ? '/jobseeker/dashboard' : '/employer/dashboard'} onClick={() => setIsNavOpen(false)}>
                  Dashboard
                </Link>
              </li>
            )}
            {isLoggedIn && (
              <li><Link to="/profile" onClick={() => setIsNavOpen(false)}>My Profile</Link></li>
            )}
            {/* Login/Logout buttons inside nav for mobile */}
            {!isLoggedIn ? (
              <li>
                <Link to="/login" className="login-button-mobile" onClick={() => setIsNavOpen(false)}>
                  <i className="material-icons">login</i>
                  <span>Login</span>
                </Link>
              </li>
            ) : (
              <li>
                <button onClick={() => { handleLogout(); setIsNavOpen(false); }} className="logout-button-mobile">
                  <i className="material-icons">exit_to_app</i>
                  <span>Logout</span>
                </button>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <div className="header-right">
        <button onClick={toggleTheme} className="theme-toggle-button">
          <i className="material-icons">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </i>
        </button>
        {/* Login/Logout buttons removed from here for mobile, handled inside nav */}
      </div>
    </header>
  );
}

export default Header;