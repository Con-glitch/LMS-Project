const mongoose = require('mongoose')

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }], // Array of 4 answer choices
  correctAnswer: { type: String, required: true }, // Correct choice
});

const sectionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  questions: [questionSchema],
});

const CourseContentSchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    sections: [sectionSchema],
    finalQuiz: [questionSchema]
})

const CourseContent = mongoose.model("CourseContent", CourseContentSchema);

module.exports = CourseContent;
