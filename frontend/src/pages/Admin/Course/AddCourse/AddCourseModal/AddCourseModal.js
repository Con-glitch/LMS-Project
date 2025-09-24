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
import Axios from "axios";
import ToastComp from "../../../../../components/Toast/Toast_Comp";
import SpinnerComp from "../../../../../components/Spinner/Spinner_comp";
import { fetchCourseInfo } from "../../../../../Redux/course/courseAction";
import "./AddCourseModal.css";

const AddCourseModal = () => {
  const [open, setOpen] = useState(false); // MUI uses 'open' instead of 'show'
  const [courseThumbnail, setCourseThumbnail] = useState(null);
  const [courseDescription, setCourseDescription] = useState("");
  const [courseName, setCourseName] = useState("");
  const [imgLabel, setImgLabel] = useState("Choose photo");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (courseThumbnail) {
      setImgLabel(courseThumbnail.name);
    }
  }, [courseThumbnail]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const courseFormHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = { courseName, courseDescription, courseThumbnail}
    console.log(formData)
    try {
      const res = await Axios.post("http://localhost:5000/post-course", formData);
      if (res.status === 200) {
        dispatch(fetchCourseInfo());
        setToast(true);
        setTimeout(() => {
          setToast(false);
        }, 3000);
        setLoading(false);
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
                required
                accept="image/*"
                onChange={(e) => setCourseThumbnail(e.target.files[0])}
                id="file-upload"
                style={{ display: "none" }}
              />
              <label htmlFor="file-upload">
                <Button variant="contained" component="span">
                  {imgLabel}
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
