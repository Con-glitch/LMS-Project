import { Paper } from "@mui/material"; // Updated for MUI v5
import React from "react";
import SidebarAdmin from "../SidebarAdmin/SidebarAdmin";
import  "./MainSidebar.module.css";

const MainSidebar = () => {
  return (
    <div className="sideBar">
      <div className="adminSidebar">
        <Paper className="py-5 px-4 shadow" style={{height: "100vh"}}>
          <SidebarAdmin />
        </Paper>
      </div>
    </div>
  );
};

export default MainSidebar;
