import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Paper, Typography } from "@mui/material";
import "../../DashBoard/Dashboard.css"
import Sidebar from "../../../components/Sidebar/Sidebar";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary"; 
import ExitToAppIcon from "@mui/icons-material/ExitToApp"; 
import DashboardIcon from "@mui/icons-material/Dashboard"; 

const TeacherDashboard = () => {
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
              Welcome To Lecturer Dashboard
            </Typography>
          </Paper>
        </Container>
      </div>
    </div>
  );
};

export default TeacherDashboard;
