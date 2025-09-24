const {
  postCourse__controller,
  getCourses__controller,
  getOneCourse__controller,
  deleteCourse__Controller,
} = require("../controllers/courseController");
const { teacherAuthentication, adminAuthentication } = require("../middlewares/authentication");
const { authenticate } = require("../middlewares/requireLogin");

const router = require("express").Router();
const upload = require("../middlewares/multer");

router.post(
  "/post-course",
  authenticate,
  teacherAuthentication,
  upload.fields([
    { name: 'courseThumbnail', maxCount: 1 }, // Match the 'image' input field
    { name: 'courseFile', maxCount: 1 },  // Match the 'file' input field
  ]),
  postCourse__controller
);

router.get("/get-courses", authenticate, getCourses__controller);

router.get("/get-course/:courseId", authenticate, getOneCourse__controller)

router.delete('/delete/:courseId',authenticate,deleteCourse__Controller)



module.exports = router;
