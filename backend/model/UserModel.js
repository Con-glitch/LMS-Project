const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    userImg: {
      url: {
        type: String,
      },
      publicId: {
        type: String,
      },
    },
    userName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["Student", "Teacher", "Admin"],
      default: "Student",
    },
  },
  { timestamps: true }
);

const UserModel = mongoose.model("User", userSchema);

module.exports = UserModel;
