import React, { useState } from "react";
import { Avatar, Paper, Typography } from "@mui/material"; // Updated to MUI v5
import CommonHeader from "../../components/Common/CommonHeader";
import ToggleProfileInfo from "./ToggleProfileInfo/ToggleProfileInfo";
import { Col, Container, Row } from "react-bootstrap";
import { Form, Button, Image } from "react-bootstrap";
import { useSelector } from "react-redux";
import "./Profile.css";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axiosInstance";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();
  const creationDate = new Intl.DateTimeFormat("en-CA").format(
    new Date(user?.createdAt)
  );
  // console.log(user.createdAt);
  const updatedDate = new Intl.DateTimeFormat("en-CA").format(
    new Date(user?.updatedAt)
  );
  // console.log(creationDate);

  const handleOpen = () => setOpen(!open);
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post("/auth/change-password", {
        password,
        newPassword,
      });

      if (response.data.success) {
        setMessage("Password updated successfully!");
        setTimeout(() => {
          setMessage("");
        }, 3000);
        setPassword("");
        setNewPassword("");
      } else {
        setMessage(response.data.message || "Error updating password");
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      console.error(error);
    }
  };

  //  // Output: "2025-01-23"
  return (
    <div>
      <CommonHeader title={user && user?.userName && user?.userName} />
      <div className="avatar">
        <Avatar className="avatar__profile__pic" />
      </div>
      <Container fluid className="mb-5">
        <Row>
          <Col md={8} className="">
            <Paper className="p-4 m-3 d-flex flex-column shadow">
              <Typography className="my-3 text-primary" variant="h5">
                Profile
              </Typography>
              <Typography
                className="my-2"
                style={{ color: "gray" }}
                variant="body2"
              >
                Username
              </Typography>
              <Typography variant="body1">
                {user && user?.userName && user?.userName}
              </Typography>
              <br />
              <Typography
                className="my-2"
                style={{ color: "gray" }}
                variant="body2"
              >
                Preferred language
              </Typography>
              <Typography variant="body1">English</Typography>
              <br />
              <Typography
                className="my-2"
                style={{ color: "gray" }}
                variant="body2"
              >
                First access to site
              </Typography>
              <Typography variant="body1">
                {user && creationDate && creationDate}
              </Typography>
              <br />
              <Typography
                className="my-2"
                style={{ color: "gray" }}
                variant="body2"
              >
                Last access to site
              </Typography>
              <Typography variant="body1">
                {user && updatedDate && updatedDate}
              </Typography>
              <br />
              <Typography
                className="my-2"
                style={{ color: "gray" }}
                variant="body2"
              >
                Email address
              </Typography>
              <Typography variant="body1">{user && user?.email}</Typography>
            </Paper>

            {user && user?.role === "Student" && (
              <Paper className="shadow p-4 d-flex flex-column m-3">
                <Typography className="my-3 text-primary" variant="h5">
                  Recent activity
                </Typography>
                <Typography
                  className="my-2"
                  style={{ color: "gray" }}
                  variant="body2"
                >
                  Courses I'm taking
                </Typography>
                <Typography variant="body1">9</Typography>
              </Paper>
            )}
          </Col>
          <Col md={4}>
            <Paper className="p-5 m-3 shadow">
              <div className="d-flex flex-column pb-4">
                <h2>Change Password</h2>
                <Button onClick={handleOpen}>Change Password</Button>
              </div>
              <Form
                onSubmit={handlePasswordChange}
                className={open ? "d-block" : "d-none"}
              >
                <Form.Group controlId="formCurrentPassword" className="mb-3">
                  <Form.Label>Current Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter current password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group controlId="formNewPassword" className="mb-3">
                  <Form.Label>New Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <Button variant="primary" type="submit">
                  Update Password
                </Button>
              </Form>
              {message && <p className="mt-3">{message}</p>}
            </Paper>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;
