import { GET__COURSES, ADD__COURSE, GET__COURSE__DETAILS } from "./courseTypes";
import Axios from "axios";
import axiosInstance from "../../axiosInstance";

export const getCourses = (courseInfo) => {
  return {
    type: GET__COURSES,
    payload: courseInfo,
  };
};

export const addCourse = (course) => ({
  type: ADD__COURSE,
  payload: course, // Course details
});

export const fetchCourseInfo = () => {
  return (dispatch) => {
    Axios.get("http://localhost:5000/get-courses", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("auth_token"),
      },
    })
      .then((result) => {
        dispatch(getCourses(result.data.courses));
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
      });
  };
};

export const deleteCourseItem = (courseId) => {
  return async (dispatch) => {
    try {
      await Axios.delete(`http://localhost:5000/delete/${courseId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
      });

      dispatch(fetchCourseInfo()); // Refresh course list after deletion
      console.log("Course deleted successfully");
    } catch (err) {
      console.error("Error deleting course:", err);
    }
  };
};
export const addNewCourse = (courseData) => {
  return (dispatch) => {
    Axios.post(
      "https://localhost:5000/post-course", // API endpoint for adding a course
      courseData,
      {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("auth_token"),
          "Content-Type": "application/json",
        },
      }
    )
      .then((response) => {
        dispatch(addCourse(response.data.course)); // Update Redux state
        dispatch(fetchCourseInfo()); // Refresh course list
      })
      .catch((err) => {
        console.error("Error adding course:", err);
      });
  };
};

// export const fetchCourseDetails = (courseId) => async (dispatch) => {
//   try {
//     const res = await axiosInstance.get(`/get-course/${courseId}`);
//     if (res.status === 200) {
//       dispatch({
//         type: GET__COURSE__DETAILS,
//         payload: res.data, // Store course data in Redux
//       });
//     }
//   } catch (error) {
//     console.error("Error fetching course:", error);
//   }
// };
export const fetchCourseDetails = (courseId) => async (dispatch) => {
  try {
    console.log("Fetching course with ID:", courseId); // Debugging

    const res = await axiosInstance.get(`/get-course/${courseId}`);
    console.log("API Response:", res.data); // Debugging

    if (res.status === 200) {
      dispatch({
        type: GET__COURSE__DETAILS,
        payload: res.data, // Store course data in Redux
      });
    }
  } catch (error) {
    console.error("Error fetching course:", error);
  }
};
