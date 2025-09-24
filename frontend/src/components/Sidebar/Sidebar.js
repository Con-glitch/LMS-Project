import { Button } from "@mui/material";
import React from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ title, link, Icon }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="sidebar__dashboard__row">
      {title === "Logout" ? (
        <div className="d-flex align-items-center">
          <Icon style={{ color: "gray", marginRight: "10px" }} />
          <Button
            style={{ color: "gray" }}
            onClick={() => {
              localStorage.clear("user");
              localStorage.clear("auth_token");
              dispatch({ type: "CLEAR__USER" });
              navigate("/login");
            }}
          >
            <span>{title}</span>
          </Button>
        </div>
      ) : (
        <Link to={`${link}`} style={{ textDecoration: "none", color: "inherit" }}>
          <div className="sidebar__link">
            <Icon style={{ marginRight: "10px", color: "inherit" }} />
            {title}
          </div>
        </Link>
      )}
    </div>
  );
};

export default Sidebar;
