import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { isSidebarOpen } = useSidebar();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/jobs', icon: 'work', label: 'Jobs' },
    { path: '/applications', icon: 'assignment', label: 'Applications' },
    { path: '/users', icon: 'group', label: 'Users' },
    { path: '/selected-candidates', icon: 'check_circle', label: 'Selected' },
    { path: '/edit-profile', icon: 'settings', label: 'Edit Profile' },
  ];

  return (
    <div className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <i className="material-icons logo-icon">business_center</i>
        <h1 className="logo-text">Trinity</h1>
      </div>

      <div className="sidebar-profile">
        <div className="profile-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
        </div>
        <div className="profile-info">
          <h3 className="profile-name">{user?.name || 'Admin User'}</h3>
          <p className="profile-email">{user?.email || 'admin@example.com'}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav-menu">
          {menuItems.map((item) => (
            <li key={item.path} className="nav-item">
              <Link 
                to={item.path} 
                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
              >
                <i className="material-icons nav-icon">{item.icon}</i>
                <span className="nav-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          <i className="material-icons logout-icon">exit_to_app</i>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;