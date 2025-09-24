import { Paper, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import AddCourse from "./AddCourse/AddCourse";
import Styles from "./AdminCourseInfo.module.css";
import Axios from "axios";
import CourseInfoTable from "./AddCourse/CourseInfoTable/CourseInfoTable";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourseInfo } from "../../../Redux/course/courseAction";
import "../../DashBoard/Dashboard.css";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Sidebar from "../../../components/Sidebar/Sidebar";

const UploadCourses = () => {
  const [data, setData] = useState([]);
  const [course, setCourse] = useState(false);
  const dispatch = useDispatch();
  const courseData = useSelector((state) => state.course.courseInfo);

  useEffect(() => {
    dispatch(fetchCourseInfo());
  }, []);
  return (
    <div className="dashboard">
      <div className="left__sidebar__dashboard">
        <Sidebar
          title="Dashboard"
          link="/teacher-dashboard"
          Icon={DashboardIcon}
        />
        <Sidebar title="Course" link="/upload" Icon={LocalLibraryIcon} />
        <Sidebar
          title="Logout"
          link="/admin/teacher-info"
          Icon={ExitToAppIcon}
        />
      </div>
      <div className="main__body__dashboard">
        <Container>
          <Paper>
            <Typography className="text-center text-primary py-5" variant="h4">
              Course-Info
            </Typography>
          </Paper>
          <div className={Styles.add__course}>
            <AddCourse course={course} setCourse={setCourse} />
          </div>
        </Container>
        {course ? (
          <Container>
            <Row>
              <CourseInfoTable course={course} setCourse={setCourse} />
            </Row>
          </Container>
        ) : null}
      </div>
    </div>
  );
};

export default UploadCourses;
