
import React from "react";
import { useAuth } from "../context/AuthProvider";
import { Navigate } from "react-router-dom";

function Protekted({ children }) {
  const { user, error, loading } = useAuth();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h2>Something went wrong!</h2>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default Protekted;
