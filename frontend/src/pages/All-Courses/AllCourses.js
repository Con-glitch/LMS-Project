import React, { lazy, Suspense } from 'react';
import { Container, Typography } from '@mui/material'; // Updated imports for MUI v5
import { Col, Row } from 'react-bootstrap';
import CardOfAllCourse from './CardOfCourse/CardOfAllCourse';
import EnrolledCourses from './CardOfCourse/Enrolled_Courses/EnrolledCourses';

const AllCourses = () => {
  return (
    <div>
      <Container>

        <Typography className="text-center my-3 border-bottom" variant="h3" color="primary">
          Enrolled Courses
        </Typography>
        <Suspense fallback={<div>Loading...</div>}>
          <EnrolledCourses />
        </Suspense>
        <Typography className="text-center my-3 border-bottom" variant="h3" color="primary">
          All Courses
        </Typography>
        <Suspense fallback={<div>Loading...</div>}>
          <CardOfAllCourse />
        </Suspense>
      </Container>
    </div>
  );
};

export default AllCourses;
