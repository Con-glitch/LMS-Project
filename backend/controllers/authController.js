const UserModel = require("../model/UserModel");
const bcrypt = require("bcryptjs");
const controllerError = require("../utils/controllerError");
const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../config/keys");
const { uploadToCloudinary } = require("../helper/cloudinaryHelper");


const register__controller = async (req, res, next) => {
  try {
    const { userName, email, password, role } = req.body;

    const userInfo = await UserModel.findOne({ email });

    if (userInfo) {
      return res.status(401).json({
        errors: { user: "User already exists" },
      });
    }
    let public_id = "";
    let url = "";

    // Only upload the profile image if it exists
    if (req.file) {
      const response = await uploadToCloudinary(req.file);
      public_id = response[1];  // Assuming response[0] is public_id
      url = response[0];        // Assuming response[1] is the URL
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = new UserModel({
      userImg: {
        url: url || "",
        publicId: public_id || "",
      },
      userName,
      email,
      password: hash,
      role: role || "Student"
    });

    await user.save();
    if(user){
      return res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: user
      })
    }else{
      controllerError(error, res, "Error occurred")
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({
      success: false,
      message: "Something happen! Please try again."
    })
  }
};

//TODO: Login Controller

const login__controller = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const userInfo = await (await UserModel.findOne({ email }));

    if (!userInfo) {
      return res.status(401).json({
        success: false,
        message: "User not found with given email",
      });
    }

    // console.log(userInfo)
    const decodedPassword = await bcrypt.compare(password, userInfo.password);
    if (!decodedPassword) {
      return res.status(401).json({
        success: false,
        message: "Incorrect Password",
      });
    }

    const accessToken = jwt.sign(
      {
        userId: userInfo._id,
        username: userInfo.username,
        email: userInfo.email,
        role: userInfo.role,
      },
      SECRET_KEY
    )
    const { role, userName, createdAt, updatedAt } = userInfo;
    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      userInfo: { email, role, userName, createdAt, updatedAt },
      accessToken
    });
  } catch (error) {
    controllerError(error, res, "Error occurred");
  }
};
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId);  // Find the user by the ID stored in the token
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);  // Return the user data
  } catch (err) {
    return res.status(500).json({ error: "Error fetching user data" });
  }
};
const updatePassword= async (req, res) => {
  try {
    const { password, newPassword } = req.body;
    const userId = req.user.id; 
    // Find the user by ID
    const user = await UserModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if the current password is correct
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Incorrect current password' });
    }

    // Update password if new password is provided
    if (newPassword) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      user.password = hashedPassword;
    }

    // Save the updated user details
    await user.save();

    // Return success response
    return res.status(200).json({
      success: true,
      message: 'Password updated successfully',
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: 'Server error, please try again later',
    });
  }
};



module.exports = {
  register__controller,
  login__controller,
  getUser,
  updatePassword,
}
