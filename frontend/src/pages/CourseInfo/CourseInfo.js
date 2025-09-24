import React, {useEffect} from "react";
import { Container, Paper, Typography } from "@mui/material"; // Updated imports for MUI v5
import CommonHeader from "../../components/Common/CommonHeader";
import Styles from "./CourseInfo.module.css";
import NoticeToggle from "./NoticeToggle/NoticeToggle";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchCourseDetails } from "../../Redux/course/courseAction";

const CourseInfo = () => {
  const { courseId } = useParams(); // Get courseId from URL
  const dispatch = useDispatch();
  const course = useSelector((state) => state.course.courseDetails); // Get course from Redux
  console.log(course?.course.courseName);
  

  useEffect(() => {
    if (courseId) {
      dispatch(fetchCourseDetails(courseId)); // Dispatch action to fetch course
    }
  }, [dispatch, courseId]);
  return (
    <div>
      <CommonHeader title={course?.course.courseName} />
      <Container className="my-5">
        <Paper className="px-5 py-3">
          <div>
            <div className="d-flex justify-content-between align-items-center my-4">
              <Typography variant="h6">Course Content</Typography>
              <Typography style={{ color: "GrayText" }} variant="subtitle2">
                Course start date: 19/09/20 Category: Jan - Jun 2021
              </Typography>
            </div>
            <NoticeToggle course={course?.course} courseId={courseId}/>
            
          </div>
        </Paper>
      </Container>
    </div>
  );
};

export default CourseInfo;
