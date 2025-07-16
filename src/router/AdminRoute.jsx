import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";

const AdminRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }
  // console.log(user.dbdata.role);
  // console.log(user);
  if (user?.dbdata.role !== "admin") {
    // console.log(user.dbdata.role);
    console.log("admin route not finding");
    toast.warning("Only Admin Can Access this route!");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AdminRoute;
