const {
  getStudent__controller,
  getTeacher__controller,
  deleteTeacher__controller,
} = require("../controllers/userController");
const {
  adminAuthentication,
  teacherAuthentication,
  studentAuthentication,
} = require("../middlewares/authentication");
const { authenticate } = require("../middlewares/requireLogin");

const router = require("express").Router();

router.get(
  "/student",
  authenticate,
  adminAuthentication,
  getStudent__controller
);

router.get(
  "/teacher",
  authenticate,
  adminAuthentication,
  getTeacher__controller
);

router.get(
  "/delete-teacher",
  authenticate,
  adminAuthentication,
  deleteTeacher__controller
);

module.exports = router;
