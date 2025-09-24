import React from "react";
import { Divider, Typography } from "@mui/material"; // Updated to MUI v5
import Styles from "./UpcomingEvent.module.css";

const UpcomingEvents = ({ title, time, Icon }) => {
  return (
    <div className={Styles.event_row}>
      <div className={Styles.title__style}>
        <Icon style={{ marginRight: 8 }} /> {/* Space between icon and title */}
        <Typography variant="subtitle1">{title}</Typography>
      </div>
      <Typography variant="subtitle2" color="textSecondary">
        {time}
      </Typography>
      <Divider style={{ margin: "10px 0" }} />
    </div>
  );
};

export default UpcomingEvents;
