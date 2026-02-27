import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import StoreContext from '../context/StoreContext';

const ProtectedRoute = ({ children }) => {
  const { state } = useContext(StoreContext);

  if (!state.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;