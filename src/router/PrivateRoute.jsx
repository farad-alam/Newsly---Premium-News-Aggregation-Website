import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
 import { toast } from "react-toastify";
const PrivateRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    toast.warning("Login First to Access this route!");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
