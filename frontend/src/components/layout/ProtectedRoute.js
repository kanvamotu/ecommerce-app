// src/components/layout/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"; // custom hook to get auth state

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth(); // get current user from context

  if (!user) {
    // if user is not logged in, redirect to login page
    return <Navigate to="/login" replace />;
  }

  // if user is logged in, render the protected page
  return children;
};

export default ProtectedRoute;