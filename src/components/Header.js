
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { toggleSidebar } = useSidebar();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-left">
        <button onClick={toggleSidebar} className="sidebar-toggle-button">
            <i className="material-icons">menu</i>
        </button>
      </div>
      <div className="header-right">
        <div className="user-menu">
            <span className="user-name">Welcome, {user ? user.name : 'Admin'}</span>
            <button onClick={handleLogout} className="logout-button">
                <i className="material-icons">exit_to_app</i>
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
