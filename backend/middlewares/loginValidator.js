const { body, validationResult } = require("express-validator");

module.exports.loginValidator = [
  body("email").not().isEmpty().withMessage("Email required"),
  body("password").not().isEmpty().withMessage("Password required"),
];

module.exports.login_validator = (req, res, next) => {
  const errors = validationResult(req).formatWith((errors) => errors.msg);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.mapped() });
  }
  next();
};
