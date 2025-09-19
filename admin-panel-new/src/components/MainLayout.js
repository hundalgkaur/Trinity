import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import ThemeToggle from './ThemeToggle';
import { useSidebar } from '../contexts/SidebarContext';

const MainLayout = () => {
  const { isSidebarOpen, toggleSidebar } = useSidebar(); // Get toggleSidebar

  return (
    <div className="App">
      <Sidebar />
      <div className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Header toggleSidebar={toggleSidebar} /> {/* Pass toggleSidebar to Header */}
        <ThemeToggle />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
      {isSidebarOpen && <div className="sidebar-backdrop" onClick={toggleSidebar}></div>} {/* Backdrop */}
    </div>
  );
};

export default MainLayout;