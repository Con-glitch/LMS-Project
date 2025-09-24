const router = require("express").Router();

const {
  enrollCourseController,
  getEnrolledCoursesController,
  unenrollCourseController,
  updateCourseProgress
} = require("../controllers/enrollController");
const { authenticate } = require("../middlewares/requireLogin");

router.post("/enroll-course", authenticate, enrollCourseController);
router.get("/enrolled-courses", authenticate, getEnrolledCoursesController);
router.put("/unenroll-course", authenticate, unenrollCourseController);
module.exports = router;
