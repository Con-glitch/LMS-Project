import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
} from "@mui/material";
import axiosInstance from "../../../axiosInstance";
import ToastComp from "../../../components/Toast/Toast_Comp";
import { Col, Container, Row } from "react-bootstrap";
import { makeStyles } from "@mui/styles";
import UnenrollCourse from "../../All-Courses/CardOfCourse/Enrolled_Courses/UnenrollCourse/UnenrollCourse";
import CourseCard from "../CourseCard/CourseCard";

const useStyles = makeStyles({
  media: {
    height: 140,
  },
});

const EnrolledCourses = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [enrolledCourses, setEnrolledCourses] = useState();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const getEnrolledCourses = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/enrolled-courses");

        if (response.data.success) {
          setEnrolledCourses(response.data.courses);
          console.log(response.data.courses);
          setTimeout(() => {
            setToast(true);
            setLoading(false);
          }, 2000);
        } else {
          setMessage(
            response.data.message || "Failed to load enrolled courses."
          );
        }
      } catch (error) {
        console.error("Error fetching enrolled courses:", error);
        setMessage(error.response?.data?.message || "An error occurred.");
      }
    };

    getEnrolledCourses();
  }, []);
  if (enrolledCourses?.length !== 0) {
    console.log(enrolledCourses);
  }

  return (
    <>
      {message && <p>{message}</p>}
      <Container>
        <ToastComp
          open={toast}
          setOpen={setToast}
          message="Courses loaded successfully"
        />
        <Row>
          {enrolledCourses?.length !== 0 ? (
            enrolledCourses?.map((course) => (
              //   <Col key={course.courseId} className="g-4" md={4}>
              //     <Card className="m-3">
              //       <CardActionArea
              //         onClick={() => navigate(`/course/${course.courseId}`)}
              //       >
              //         <CardMedia
              //           className={classes.media}
              //           image={course.courseThumbnail}
              //           title={course.courseName}
              //         />
              //         <CardContent>
              //           <Typography gutterBottom variant="h5">
              //             {course.courseName}
              //           </Typography>
              //           <Typography variant="body2" color="textSecondary">
              //             {course.courseDescription}
              //           </Typography>
              //         </CardContent>
              //       </CardActionArea>
              //       <CardActions className="p-2">
              //         <UnenrollCourse courseId={course.courseId} />
              //       </CardActions>
              //     </Card>
              //   </Col>
              <CourseCard
                key={course.courseId}
                title={course.courseDescription}
                name={course.courseName}
                id={course.courseId}
                img={course.courseThumbnail}
                progress={course.progress}
              />
            ))
          ) : (
            <div>
              <Typography variant="h6" sx={{ mt: 5, mb: 5 }}>
                No enrolled Courses
              </Typography>
            </div>
          )}
        </Row>
      </Container>
    </>
  );
};

export default EnrolledCourses;
