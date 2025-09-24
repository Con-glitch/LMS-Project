import React from "react";
import SideCalender from "../../../components/Calender/SideCalender";
import UpcomingEvents from "./UpcommingEvents/UpcomingEvents";
import PersonIcon from "@mui/icons-material/Person"; // Updated to MUI v5
import { Typography } from "@mui/material"; // Updated to MUI v5

const RightSidebar = () => {
  // const eventData = [
  //   { title: "Attendance", time: "Thursday, 6 May, 12:00 AM" },
  //   { title: "Lecture 1", time: "Friday, 7 May, 10:00 AM" },
  //   { title: "Assignment Deadline", time: "Monday, 10 May, 5:00 PM" },
  //   { title: "Exam Review", time: "Tuesday, 11 May, 2:00 PM" },
  //   { title: "Course Feedback", time: "Wednesday, 12 May, 1:00 PM" },
  // ];

  return (
    <div>
      {/* <div
        className="mb-4 rounded shadow"
        style={{ backgroundColor: "white", padding: "10px" }}
      >
        <Typography variant="h6" className="p-3">
          Upcoming Events
        </Typography>

        {eventData.map((event, index) => (
          <UpcomingEvents
            key={index}
            Icon={PersonIcon}
            title={event.title}
            time={event.time}
          />
        ))}
      </div> */}
      {/* <SideCalender /> */}
    </div>
  );
};

export default RightSidebar;
