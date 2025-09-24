import React from "react";
import { Navigate, Outlet } from "react-router-dom";  // Use Navigate for redirection

const TeacherRoute = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  // If user is authenticated and has the role "Teacher", render the element, else redirect to login
  return user && user.role === "Teacher" ? <Outlet /> : <Navigate to="/login" />;
};

export default TeacherRoute;
