import React from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../services/auth';

function AdminRoute({ children }) {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  
  if (!authService.isAdmin()) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
}

export default AdminRoute;

