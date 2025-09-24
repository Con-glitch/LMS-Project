import React, { useState } from "react";
import { makeStyles } from "@mui/styles"; // MUI v5 update
import Accordion from "@mui/material/Accordion"; // MUI v5 update
import AccordionSummary from "@mui/material/AccordionSummary"; // MUI v5 update
import AccordionDetails from "@mui/material/AccordionDetails"; // MUI v5 update
import Typography from "@mui/material/Typography"; // MUI v5 update
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"; // MUI v5 update
import NoticeToggleRow from "./NoticeToggleRow/NoticeToggleRow";
import NoteAddIcon from "@mui/icons-material/NoteAdd"; // MUI v5 update
import { toggleTitle } from "../ToggleData/ToggleData";
import { Divider } from "@mui/material"; // MUI v5 update
import InsertCommentIcon from "@mui/icons-material/InsertComment"; // MUI v5 update
import MovieFilterIcon from "@mui/icons-material/MovieFilter"; // MUI v5 update
import ExtensionIcon from "@mui/icons-material/Extension"; // MUI v5 update
import { Link } from "react-router-dom";
import "./NoticeToggle.css";

const useStyles = makeStyles((theme) => ({
  root: {
    width: "100%",
    margin: "10px 0px",
  },
  heading: {
    // fontSize: theme.typography.pxToRem(15),
    // fontWeight: theme.typography.fontWeightRegular,
  },
}));

const NoticeToggle = ({ course, courseId }) => {
  const classes = useStyles();
  const [toggle, setToggle] = useState();
  console.log(course?.sections);
  return (
    <div>
      <div className={classes.root}>
        <Accordion style={{ backgroundColor: "#EDEFF7" }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
          >
            <Typography className={classes.heading}>
              {toggleTitle.title}
            </Typography>
          </AccordionSummary>
          <Typography className="mx-3 my-2" variant="h6">
            {toggleTitle.title}
          </Typography>
          <Typography className="mx-5 my-2" variant="h6">
            Lesson Materials
          </Typography>
          <AccordionDetails>
            <NoticeToggleRow
              Icon={NoteAddIcon}
              title="Course Announcement"
              description="General news and announcements from the teachers for the students of the course. Teachers will use this activity to post course updates and students are automatically subscribed to this announcement for quick updates."
            />
            <Divider />
          </AccordionDetails>
          <AccordionDetails>
            <NoticeToggleRow
              Icon={MovieFilterIcon}
              title="Lesson Document (Presentation)File"
              description="This is the main material from the teacher on the lesson."
            />
            <Divider />
          </AccordionDetails>
          <AccordionDetails>
            <NoticeToggleRow
              Icon={ExtensionIcon}
              title="External resource for the lessonURL"
              description="Click on Edit and replace the Title and external URL to add external resources relevant to the lesson."
            />
            <a href="https://www.geeksforgeeks.org" target="blank">
              {" "}
              https://www.geeksforgeeks.org
            </a>
            <Divider />
          </AccordionDetails>
          <AccordionDetails>
            <Typography variant="h6">Lesson Activities</Typography>
          </AccordionDetails>
          <AccordionDetails>
            <Divider />
          </AccordionDetails>
        </Accordion>
        <ul className="ps-0">
          {course?.sections &&
            course?.sections?.map((val, index) => {
              return (
                <li key={index} className="lecture__style">
                  <Link
                    to={
                      val?._id
                        ? `/course/${courseId}/sections/${val._id}`
                        : `/all-courses`
                    }
                    className="lecture__style__link"
                  >
                    {val?.title}
                  </Link>
                </li>
              );
            })}
        </ul>
        <div className="lecture__style">
          <Link
            to={courseId ? `/${courseId}/final-quiz` : `/all-courses`}
            className="lecture__style__link"
          >
            Final Quiz
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NoticeToggle;
