const {
  login__controller,
  register__controller,
  getUser,
  updatePassword
} = require("../controllers/authController");
const { login_validator , loginValidator} = require("../middlewares/loginValidator");
const {registerValidator , register_validator} = require("../middlewares/registerValidator");
const {authenticate} = require('../middlewares/requireLogin')
// const loginValidator = require("../middlewares/loginValidator");
// const register_validator = require("../middlewares/registerValidator");

const router = require("express").Router();

router.post("/login", loginValidator,login_validator,login__controller)

router.post("/register",registerValidator, register_validator ,register__controller)

router.get("/user", authenticate, getUser)
router.post("/change-password", authenticate, updatePassword)

module.exports = router;
