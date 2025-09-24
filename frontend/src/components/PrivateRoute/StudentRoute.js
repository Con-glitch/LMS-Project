import React from "react";
import { Navigate, Outlet } from "react-router-dom";  // Use Navigate for redirection

const StudentRoute = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  // If user is authenticated and has the role "Student", render the element, else redirect to login
  return user && user.role === "Student" ? <Outlet /> : <Navigate to="/login" />;
};

export default StudentRoute;
