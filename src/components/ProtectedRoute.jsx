import React from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../utils/storage';

const ProtectedRoute = ({ children, requiredRole }) => {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
