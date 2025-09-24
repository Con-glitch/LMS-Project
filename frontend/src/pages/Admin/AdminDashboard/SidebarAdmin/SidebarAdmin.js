import React from "react";
import Styles from "./SidebarAdmin.module.css";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary"; // Updated for MUI v5
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount"; // Updated for MUI v5
import ExitToAppIcon from "@mui/icons-material/ExitToApp"; // Updated for MUI v5
import DashboardIcon from "@mui/icons-material/Dashboard"; // Updated for MUI v5
import GroupIcon from "@mui/icons-material/Group"; // Updated for MUI v5
import PersonIcon from "@mui/icons-material/Person"; // Updated for MUI v5

const SidebarAdmin = () => {
  return (
    <div className={Styles.sidebarAdmin}>
      <Sidebar title="Dashboard" link="/admin-dashboard" Icon={DashboardIcon} />
      <Sidebar
        title="Course"
        link="/admin/course-info"
        Icon={LocalLibraryIcon}
      />
      <Sidebar
        title="Student"
        link="/admin/student-info"
        Icon={GroupIcon}
      />
      <Sidebar
        title="Teacher"
        link="/admin/teacher-info"
        Icon={PersonIcon}
      />
      <Sidebar title="Logout" link="/admin/teacher-info" Icon={ExitToAppIcon} />
    </div>
  );
};

export default SidebarAdmin;
