const mongoose = require("mongoose");

const questionSchema = mongoose.Schema({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }], // Array of 4 answer choices
  correctAnswer: { type: String, required: true }, // Correct choice
});

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  questions: [questionSchema],
});

const courseSchema = mongoose.Schema(
  {
    courseName: {
      type: String,
      required: true,
    },
    courseDescription: {
      type: String,
      required: true,
    },

    courseThumbnail: {
      url: {
        type: String,
        required: true,
      },
  
      publicId: {
        type: String,
        required: true,
      },
    },
    courseFile:{
      url: {
        type: String,
        required: true,
      },
  
      publicId: {
        type: String,
        required: true,
      },
    },
    sections: [sectionSchema],
    finalQuiz: [questionSchema],
    createdAt: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const CourseModel = mongoose.model("Course", courseSchema);

module.exports = CourseModel;
