// src/routes/AdminRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('userRole');
  
  // Check if user is logged in and is admin
  if (!token || userRole !== 'admin') {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

export default AdminRoute;