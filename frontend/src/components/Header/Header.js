import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ChatIcon from "@mui/icons-material/Chat";
import SettingsIcon from "@mui/icons-material/Settings";
import { Avatar, Button, IconButton } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import NotesIcon from "@mui/icons-material/Notes";
import { useDispatch } from "react-redux";
import "./Header.css";
import logo from "../../assets/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [toggle, setToggle] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  // console.log(user)

  const handleLogout = () => {
    localStorage.clear();
    dispatch({ type: "CLEAR__USER" });
    navigate("/login");
  };

  const toggleClose = () => setToggle(false);

  // Component to render role-based navigation links
  const RoleBasedNavLinks = () => {
    if (!user || !user.role) return null;

    switch (user.role) {
      case "Teacher":
        return (
          <li>
            <NavLink onClick={toggleClose} to="/teacher-dashboard">
              Dashboard
            </NavLink>
          </li>
        );
      case "Admin":
        return (
          <>
            <li>
              <NavLink onClick={toggleClose} to="/admin-dashboard">
                Dashboard
              </NavLink>
            </li>
            <li className="admin__toggle__menu">
              <NavLink onClick={toggleClose} to="/admin/course-info">
                Course-Info
              </NavLink>
            </li>
            <li className="admin__toggle__menu">
              <NavLink onClick={toggleClose} to="/admin/student-info">
                Student-Info
              </NavLink>
            </li>
            <li className="admin__toggle__menu">
              <NavLink onClick={toggleClose} to="/admin/teacher-info">
                Teacher-Info
              </NavLink>
            </li>
          </>
        );
      case "Student":
        return (
          <>
            <li>
              <NavLink onClick={toggleClose} to="/">
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink onClick={toggleClose} to="/ucam">
                UCAM
              </NavLink>
            </li>
            <li>
              <NavLink onClick={toggleClose} to="/library">
                Library
              </NavLink>
            </li>
          </>
        );
      default:
        return null;
    }
  };

  const RoleBasedHomepage = () => {
    if (!user || !user.role) return null;
    switch (user.role) {
      case "Admin":
        return (
          <>
            <Link to="/admin-dashboard">
              <img src={logo} alt="Logo" />
              <h4>LMS</h4>
            </Link>
          </>
        );
      case "Student":
        return (
          <>
            <Link to="/">
              <img src={logo} alt="Logo" />
              <h4>LMS</h4>
            </Link>
          </>
        );
      case "Teacher":
        return (
          <>
            <Link to="/teacher-dashboard">
              <img src={logo} alt="Logo" />
              <h4>LMS</h4>
            </Link>
          </>
        );
    }
  };

  return (
    <div className="header">
      {/* Left Header */}
      <div className="left__header">
        {user && (
          <RoleBasedHomepage/>
        )}
      </div>

      {/* Middle Header */}
      <div
        className={`middle__header ${
          toggle ? "show__sidebar__nav" : "sidebar__nav"
        }`}
      >
        {user && (
          <ul>
            <RoleBasedNavLinks />
            <li>
              <Link onClick={toggleClose} to="/profile">
                Profile
              </Link>
            </li>
            <li>
              <NavLink onClick={toggleClose} to="/all-courses">
                All Courses
              </NavLink>
            </li>
            <li className="logout__button">
              <Button onClick={handleLogout}>Logout</Button>
            </li>
          </ul>
        )}
      </div>

      {/* Right Header */}
      {user ? (
        <div className="right__header">
          <IconButton>
            <VisibilityOffIcon />
          </IconButton>
          <IconButton>
            <NotificationsActiveIcon />
          </IconButton>
          <IconButton>
            <ChatIcon />
          </IconButton>
          <IconButton>
            <SettingsIcon />
          </IconButton>
          <Link to="/profile">
            <Avatar>{user.name?.[0] || "R"}</Avatar>
          </Link>
        </div>
      ) : (
        <div className="d-flex">
          <ul className="d-flex justify-content-between align-items-center list-unstyled">
            <li className="me-3">
              <NavLink to="/login">Login</NavLink>
            </li>
            <li>
              <NavLink to="/register" className="mr-3">Register</NavLink>
            </li>
          </ul>
        </div>
      )}

      {/* Sidebar Toggle */}
      {user && (
        <div className="menu__toggle__icon mr-auto">
          <IconButton onClick={() => setToggle(!toggle)}>
            {!toggle ? (
              <NotesIcon fontSize="large" />
            ) : (
              <ClearIcon fontSize="large" />
            )}
          </IconButton>
        </div>
      )}
    </div>
  );
};

export default Header;
