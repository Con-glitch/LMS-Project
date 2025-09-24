import React, { useState } from "react";
import { Button } from "@mui/material";
import axiosInstance from "../../../../../axiosInstance";

const UnenrollCourse = ({ courseId }) => {
  const enrolledCourses = JSON.parse(localStorage.getItem("enrolledCourses")) || {};
  if (!enrolledCourses[courseId]) {
    console.log("Course not found in local storage");
    return;
  }
  console.log(enrolledCourses);
  const unenrollCourse = async () => {
    try {
      const response = await axiosInstance.put(`/unenroll-course`, {
        courseId,
      });
      if (response.data.success) {
        window.location.reload();
        delete enrolledCourses[courseId];
        localStorage.setItem("enrolledCourses", JSON.stringify(enrolledCourses));
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Button variant="contained" color="primary" onClick={unenrollCourse}>
      Unenroll
    </Button>
  );
};

export default UnenrollCourse;
