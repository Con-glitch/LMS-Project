import React from "react";
import { IconButton } from "@mui/material";  // MUI v5 update
import Styles from './Body4Card.module.css';
import { Link } from "react-router-dom";

const Body4Card = ({ title, Icon, shortTitle, link }) => {
  return (
    <Link to={`${link}`} className={Styles.body4__card}>
      <div>
        <span className={Styles.shortTitle}>{shortTitle}</span>
        <h6>{title}</h6>
      </div>
      
      <IconButton className={Styles.icon__style}>
        <Icon fontSize="large" className="icon__style__b4card" />
      </IconButton>
    </Link>
  );
};

export default Body4Card;
