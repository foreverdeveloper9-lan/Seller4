// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSeller } from '../contexts/SellerContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSeller();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/seller/onboarding" replace />;
  }

  return children;
};

export default ProtectedRoute;