import React, { useState, useEffect } from "react";
import {
  Button,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material"; // Using MUI
import { useDispatch } from "react-redux";
import axiosInstance from "../../../../../axiosInstance";
import ToastComp from "../../../../../components/Toast/Toast_Comp";
import SpinnerComp from "../../../../../components/Spinner/Spinner_comp";
import { fetchCourseInfo } from "../../../../../Redux/course/courseAction";
import "./AddCourseModal.css";

const AddCourseModal = () => {
  const [open, setOpen] = useState(false); // MUI uses 'open' instead of 'show'
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [courseFile, setCourseFile] = useState(null);
  const [courseDescription, setCourseDescription] = useState("");
  const [courseName, setCourseName] = useState("");
  const [imgLabel, setImgLabel] = useState("Choose photo");
  const [fileLabel, setFileLabel] = useState("Choose PDF file");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (courseThumbnail) {
      setImgLabel(courseThumbnail.name);
    }
    if (courseFile) {
      setFileLabel(courseFile.name);
    }
  }, [courseThumbnail, courseFile]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const courseFormHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!courseName || !courseDescription || !courseThumbnail || !courseFile) {
      console.error("All fields are required!");
      setLoading(false);
      return;
    }
  
    const formData = new FormData();
    formData.append("courseName", courseName);
    formData.append("courseDescription", courseDescription);
    formData.append("courseThumbnail", courseThumbnail);
    formData.append("courseFile", courseFile);
    console.log(formData)
  
    for (let pair of formData.entries()) {
      console.log(pair[0] + ": ", pair[1]);
    }
    try {
      const res = await axiosInstance.post("/post-course", formData);
      if (res.status === 201) {
        dispatch(fetchCourseInfo());
        setToast(true);
        setTimeout(() => {
          setToast(false);
        }, 3000);
        setLoading(false);
        setCourseName('')
        setCourseThumbnail('')
        setCourseDescription(null)
        setCourseFile(null)
        handleClose();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Button color="primary" variant="contained" onClick={handleOpen}>
        Add Course
      </Button>

      <ToastComp
        setToast={setToast}
        renderToast={toast}
        msg="Course Uploaded Successfully"
      />

      {/* MUI Dialog replacing Bootstrap Modal */}
      <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
        <DialogTitle>
          <Typography variant="h4" color="textSecondary">
            Add Course
          </Typography>
        </DialogTitle>

        <DialogContent>
          {loading && <SpinnerComp />}

          <form onSubmit={courseFormHandler} encType="multipart/form-data">
            <TextField
              fullWidth
              required
              label="Course Name"
              variant="outlined"
              margin="dense"
              onChange={(e) => setCourseName(e.target.value)}
              value={courseName}
            />

            <TextField
              fullWidth
              required
              label="Course Description"
              variant="outlined"
              margin="dense"
              multiline
              rows={3}
              onChange={(e) => setCourseDescription(e.target.value)}
              value={courseDescription}
            />

            <div style={{ marginTop: "16px" }}>
              <input
                type="file"
                accept="image/*"
                name="courseThumbnail"
                onChange={(e) => setCourseThumbnail(e.target.files[0])}
                id="img-upload"
                style={{ display: "none" }}
              />
              <label htmlFor="img-upload">
                <Button variant="contained" component="span">
                  {imgLabel}
                </Button>
              </label>
            </div>

            <div style={{ marginTop: "16px" }}>
              <input
                type="file"
                accept=".pdf"
                name="courseFile"
                onChange={(e) => setCourseFile(e.target.files[0])}
                id="file-upload"
                style={{ display: "none" }}
              />
              <label htmlFor="file-upload">
                <Button variant="contained" component="span">
                  {fileLabel}
                </Button>
              </label>
            </div>

            <Button
              type="submit"
              color="primary"
              variant="contained"
              style={{ marginTop: "16px" }}
            >
              Submit
            </Button>
          </form>
        </DialogContent>

        <DialogActions>
          <Button color="secondary" variant="contained" onClick={handleClose}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AddCourseModal;
