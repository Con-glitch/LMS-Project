import React from "react";
import { Navigate, Outlet } from "react-router-dom";  // Use Navigate for redirection

const AdminRoute = ({ element }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  // If user is authenticated and has the role "Admin", render the element, else redirect to login
  return user && user.role === "Admin" ? <Outlet /> : <Navigate to="/login" />;
};

export default AdminRoute;
