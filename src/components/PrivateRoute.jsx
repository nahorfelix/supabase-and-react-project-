import React from 'react';
import { Navigate } from 'react-router-dom';
import { UserAuth } from '../contexts/AuthContext';

export default function PrivateRoute({ children }) {
  const { session } = UserAuth();
  if (session?.user) {
    return children;
  }
  return <Navigate to="/login" replace />;
}
