import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  let userRole = null;

  if (user) {
    try {
      userRole = JSON.parse(user).role;
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      return <Navigate to="/login" replace />;
    }
  }

  if (!token) {
    // Not logged in, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // Logged in but no allowed role, redirect to home or unauthorized page
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
