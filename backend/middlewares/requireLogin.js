require("dotenv").config()
const jwt = require("jsonwebtoken");
const User = require("../model/UserModel");

const authenticate = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ success: false, message: "No token provided." });
  }

  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ success: false, message: "Token missing or invalid." });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
    
    // Optional: Fetch user data from the database
    const user = await User.findById(decodedToken.userId);
    console.log(decodedToken.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }

    req.user = user; // Attach user data to the request
    next(); // Proceed to the next middleware or route
  } catch (err) {
    console.error(err);
    return res.status(401).json({ success: false, message: "Invalid or expired token." });
  }
};

module.exports = { authenticate };
