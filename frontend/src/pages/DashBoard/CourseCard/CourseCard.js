import { Button, Divider } from '@mui/material'; // Updated to MUI v5
import React from 'react';
import { Link } from 'react-router-dom';
import Styles from './CourseCard.module.css';
import LazyLoad from 'react-lazyload';

const CourseCard = ({ title, name, id, img, progress }) => {
  return (
    <LazyLoad height={200} offset={100} once={true}>
      <div className={Styles.course__Card}>
        <Link to={`/course/${id}`} className={Styles.container}>
          <img className={Styles.image} src={img} alt="Course Thumbnail" />
          <div className={Styles.overlay}>
            <p className={Styles.text}>View</p>
          </div>
        </Link>

        <div className={Styles.course__content}>
          <span className={Styles.course__date}>Jan-Jun 2021</span>
          <h5 className={Styles.course__name}>{name}</h5>
          <h5 className={Styles.course__title}>{title}</h5>
          <br/>
          <span className={Styles.course__description}>
            This is a course template which is to be used as the course kit for the teachers.
          </span><br/>
          {progress && <h4 className='mt-3'>Progress : {`${progress}`}%</h4>}
        </div>
      </div>
      <Divider />
    </LazyLoad>
  );
};

export default CourseCard;
