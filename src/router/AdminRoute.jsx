import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
 import { toast } from "react-toastify";
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    toast.warning("Only Admin Can Access this route!")
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
