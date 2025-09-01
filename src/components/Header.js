import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext'; // Import useAuth from admin panel's AuthContext
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const { isLoggedIn, userRole, logout } = useAuth(); // Use the auth context
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for mobile menu

  const handleLogout = () => {
    logout(); // Use the logout function from AuthContext
    navigate('/login'); // Redirect to admin login page
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="app-header">
      <nav className="navbar">
        <Link to="/dashboard" className="navbar-brand">Admin Panel</Link>
        <button className="menu-toggle" onClick={toggleMenu}>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>
        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}> {/* Add open class for styling */}
          {isLoggedIn && userRole === 'admin' && (
            <>
              <li><Link to="/dashboard" onClick={toggleMenu}>Admin Dashboard</Link></li>
              <li><Link to="/users" onClick={toggleMenu}>Users</Link></li>
              <li><Link to="/adduser" onClick={toggleMenu}>Add User</Link></li>
              <li><Link to="/jobs" onClick={toggleMenu}>Jobs (Admin)</Link></li>
              <li><Link to="/applications" onClick={toggleMenu}>Applications</Link></li>
              <li><Link to="/selected-candidates" onClick={toggleMenu}>Selected Candidates</Link></li>
            </>
          )}
          {isLoggedIn && (userRole === 'jobseeker' || userRole === 'employer') && (
            <>
              <li><Link to="/dashboard" onClick={toggleMenu}>User Dashboard</Link></li>
              <li><Link to="/jobs" onClick={toggleMenu}>Jobs (User)</Link></li>
              <li><Link to="/applications" onClick={toggleMenu}>My Applications</Link></li>
            </>
          )}
          {isLoggedIn ? (
            <li><button onClick={handleLogout} className="logout-button">Logout</button></li>
          ) : (
            <li><Link to="/login" onClick={toggleMenu}>Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
