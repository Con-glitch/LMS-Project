const mongoose = require("mongoose");

const CourseEnrollSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      unique: true,
      required: true,
    },
    enrolledCourses: [
      {
        courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Courses", required: true },
        completedSections: [
          {
            sectionId: { type: mongoose.Schema.Types.ObjectId, required: true },
            score: { type: Number, default: 0 },
            completedAt: { type: Date, default: Date.now },
          },
        ],
        progress: { type: Number, default: 0 },
        finalQuizCompleted: { type: Boolean, default: false }, // New field
        finalQuizScore: { type: Number, default: 0 }, // Stores the final quiz score
        courseCompleted: { type: Boolean, default: false }, // Course completion status
      },
    ],
  },
  {
    timestamps: true,
  }
);



const CourseEnrollModel = mongoose.model("EnrollCourses", CourseEnrollSchema);

module.exports = CourseEnrollModel;
