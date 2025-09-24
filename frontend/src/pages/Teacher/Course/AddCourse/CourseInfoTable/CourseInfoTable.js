import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Container, IconButton, TableFooter, TablePagination,
} from "@mui/material";
import TablePaginationActions from "@mui/material/TablePagination/TablePaginationActions";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { deleteCourseItem, fetchCourseInfo } from "../../../../../Redux/course/courseAction";

const useStyles = makeStyles({
  table: {
    minWidth: 650,
  },
  root: {
    height: "100%",
    paddingTop: "30px",
  },
});

const CourseInfoTable = () => {
  const classes = useStyles();
  const dispatch = useDispatch();

  const courseData = useSelector((state) => state.course.courseInfo) || [];
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    dispatch(fetchCourseInfo());
  }, [dispatch]);

  const handleDeleteCourse = (courseId) => {
    dispatch(deleteCourseItem(courseId)).then(() => {
      dispatch(fetchCourseInfo()); // Refresh the course list after deletion
    });
  };

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, courseData.length - page * rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Container className={classes.root}>
      <TableContainer component={Paper}>
        <Table className={classes.table} aria-label="course info table">
          <TableHead>
            <TableRow>
              <TableCell align="center">Id</TableCell>
              <TableCell align="center">Course Name</TableCell>
              <TableCell align="center">Thumbnail</TableCell>
              <TableCell align="center">Created At</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(rowsPerPage > 0
              ? courseData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              : courseData
            ).map((row) => (
              <TableRow key={row._id}>
                <TableCell align="center">{row._id}</TableCell>
                <TableCell align="center">{row.courseName}</TableCell>
                <TableCell align="center">
                  <img
                    style={{ height: "40px", width: "60px", objectFit: "contain" }}
                    src={row.courseThumbnail?.url || ""}
                    alt="thumbnail"
                  />
                </TableCell>
                <TableCell align="center">{new Date(row.createdAt).toLocaleString()}</TableCell>
                <TableCell align="center">
                  <IconButton>
                    <EditIcon color="primary" />
                  </IconButton>
                  <IconButton onClick={() => handleDeleteCourse(row._id)}>
                    <DeleteIcon style={{ color: "red" }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {emptyRows > 0 && (
              <TableRow style={{ height: 53 * emptyRows }}>
                <TableCell colSpan={6} />
              </TableRow>
            )}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 7, 10, 25, { label: "All", value: -1 }]}
                colSpan={3}
                count={courseData.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                ActionsComponent={TablePaginationActions}
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default CourseInfoTable;
