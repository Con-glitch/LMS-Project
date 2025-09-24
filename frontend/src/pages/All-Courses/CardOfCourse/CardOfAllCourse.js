import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourseInfo } from "../../../Redux/course/courseAction";
import { Col, Container, Row } from "react-bootstrap";
import SpinnerComp from "../../../components/Spinner/Spinner_comp";
import axiosInstance from "../../../axiosInstance";
import ToastComp from "../../../components/Toast/Toast_Comp";
import EnrolledCourses from "./Enrolled_Courses/EnrolledCourses";

const useStyles = makeStyles({
  media: {
    height: 140,
  },
});

const CardOfAllCourse = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const { courseInfo } = useSelector((state) => state.course);
  const [enrolledCourses, setEnrolledCourses] = useState({});
  const [error, setError] = useState(null); // Error state
  const [loading, setLoading] = useState(false); // Loading state
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    dispatch(fetchCourseInfo());
  }, [dispatch]);

  useEffect(() => {
    // Check localStorage for enrolled courses and update the state
    const enrolledFromStorage = JSON.parse(localStorage.getItem('enrolledCourses')) || {};
    setEnrolledCourses(enrolledFromStorage);
  }, []);

  const enrollHandler = async (courseId) => {
    setError(null); // Clear previous errors
    setLoading(true); // Set loading to true
    try {
      const response = await axiosInstance.post("/enroll-course", { courseId });

      if (response.data.success) {
        const updatedEnrolledCourses = { ...enrolledCourses, [courseId]: true };
        setEnrolledCourses(updatedEnrolledCourses);

        // Store the updated list of enrolled courses in localStorage
        localStorage.setItem('enrolledCourses', JSON.stringify(updatedEnrolledCourses));

        window.location.reload();
        setIsEnrolled(true);
        setLoading(false);
        setTimeout(() => {
          setToast(true);
        }, 2000);
      } else {
        setError(response.data.message || "Failed to enroll.");
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "An error occurred during enrollment.";
      setTimeout(() => {
        setError(errorMessage);
      }, 2000);
      setLoading(false);
    }
  };

  return (
    <Container>
      {loading && <p style={{ color: "red" }}>Enrolling...</p>}
      <ToastComp
        setToast={setToast}
        renderToast={toast}
        msg="Enrolled successfully!"
      />
      {error && (
        <Typography color="error" style={{ margin: "10px 0" }}>
          {error}
        </Typography>
      )}
      <Row className="g-4">
        {courseInfo.length > 0 ? (
          courseInfo.map((val) => (
            <Col key={val._id} className="g-4" md={4}>
              <Card className="m-3">
                <CardActionArea>
                  <CardMedia
                    className={classes.media}
                    image={val.courseThumbnail.url}
                    title={val.courseName}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5">
                      {val.courseName}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {val.courseDescription}
                    </Typography>
                  </CardContent>
                </CardActionArea>
                <CardActions className="p-2">
                  <Button
                    onClick={() => enrollHandler(val._id)}
                    variant="contained"
                    color="primary"
                    disabled={enrolledCourses[val._id]}
                  >
                    {enrolledCourses[val._id] ? "Enrolled" : "Enroll"}
                  </Button>
                </CardActions>
              </Card>
            </Col>
          ))
        ) : (
          <div className="d-flex justify-content-center align-items-center w-100 h-100">
            <SpinnerComp />
          </div>
        )}
      </Row>
    </Container>
  );
};

export default CardOfAllCourse;