import { Divider, Typography } from '@mui/material'; // Updated to MUI v5
import React from 'react';
import Styles from './NoticeToggleRow.module.css';

const NoticeToggleRow = ({ Icon, title, description }) => {
  return (
    <>
      <div className={Styles.NoticeToggleRow}>
        <div className={Styles.title__style}>
          <Icon className={`${Styles.icon} mr-2`} style={{ color: "#CD5C5C" }} />
          <Typography variant="subtitle1" className={Styles.title}>
            {title}
          </Typography>
        </div>
        <Typography className={`${Styles.description} ml-4`} color="textSecondary" variant="subtitle1">
          {description}
        </Typography>
      </div>
      <Divider />
    </>
  );
};

export default NoticeToggleRow;
