
import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      className="theme-toggle" 
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <i className="material-icons theme-toggle-icon">
        {theme === 'dark' ? 'light_mode' : 'dark_mode'}
      </i>
    </button>
  );
};

export default ThemeToggle;
