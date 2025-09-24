const CourseEnrollModel = require('../model/CourseEnrollModel')
const CourseModel = require('../model/CourseModel')

const getSectionController = async (req, res) => {
  try {
    const { courseId, sectionId } = req.params;
    const userId = req.user._id;

    // Find the user's enrolled courses and completed sections
    const enrollRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollRecord) {
      return res.status(404).json({ message: "Enrollment record not found" });
    }

    const enrolledCourse = enrollRecord.enrolledCourses.find(
      (course) => course.courseId.toString() === courseId
    );

    if (!enrolledCourse) {
      return res.status(404).json({ message: "Course not found for this user" });
    }

    const course = await CourseModel.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const requestedSectionIndex = course.sections.findIndex(
      (section) => section._id.toString() === sectionId
    );

    if (requestedSectionIndex === -1) {
      return res.status(404).json({ message: "Section not found" });
    }

    // Check if the previous section is completed
    if (requestedSectionIndex > 0) {
      const previousSectionId = course.sections[requestedSectionIndex - 1]._id.toString();

      const hasCompletedPrevious = enrolledCourse.completedSections.some(
        (section) => section.sectionId.toString() === previousSectionId
      );

      if (!hasCompletedPrevious) {
        return res.status(403).json({
          message: "Complete the previous section before accessing this section",
        });
      }
    }

    // Return the requested section data
    const section = course.sections[requestedSectionIndex];

    res.status(200).json({ section });
  } catch (error) {
    console.error("Error fetching section:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const completeSectionController = async (req, res) => {
  try {
    const { courseId, sectionId, score } = req.body;
    const userId = req.user?._id;

    if (!courseId || !sectionId || score === undefined) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (score < 80) {
      return res.status(400).json({ message: "Score below pass mark. Try again." });
    }

    const enrollRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollRecord) {
      return res.status(404).json({ message: "Enrollment record not found" });
    }

    const enrolledCourse = enrollRecord.enrolledCourses.find(
      (course) => course.courseId.toString() === courseId
    );

    if (!enrolledCourse) {
      return res.status(404).json({ message: "Course not enrolled" });
    }

    const alreadyCompleted = enrolledCourse.completedSections.some(
      (section) => section.sectionId.toString() === sectionId
    );

    if (alreadyCompleted) {
      return res.status(400).json({ message: "Section already completed" });
    }

    // Mark section as completed
    enrolledCourse.completedSections.push({
      sectionId,
      score,
      completedAt: new Date(),
    });

    // Get total sections and final quiz count
    const getCourse = await CourseModel.findById(courseId);
    const totalSections = getCourse.sections.length;
    const completedSections = enrolledCourse.completedSections.length;

    // Include final quiz in progress calculation
    const totalSteps = totalSections + 1;
    const completedSteps = completedSections + (enrolledCourse.finalQuizCompleted ? 1 : 0);

    enrolledCourse.progress = ((completedSteps / totalSteps) * 100).toFixed(2);

    // Mark course as completed if progress is 100%
    if (enrolledCourse.progress == 100) {
      enrolledCourse.courseCompleted = true;
    }

    await enrollRecord.save();

    res.status(200).json({
      message: "Section completed successfully",
      progress: enrolledCourse.progress,
      courseCompleted: enrolledCourse.courseCompleted,
    });
  } catch (error) {
    console.error("Error completing section:", error);
    res.status(500).json({ message: "Server error while completing section" });
  }
};

const getFinalQuizController = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user._id;

    // Find the user's enrollment record
    const enrollRecord = await CourseEnrollModel.findOne({ userId });
    if (!enrollRecord) {
      return res.status(404).json({ message: "Enrollment record not found" });
    }

    const enrolledCourse = enrollRecord.enrolledCourses.find(
      (course) => course.courseId.toString() === courseId
    );

    if (!enrolledCourse) {
      return res.status(404).json({ message: "Course not enrolled" });
    }

    // Ensure all sections are completed before fetching the final quiz
    const course = await CourseModel.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const totalSections = course.sections.length;
    const completedSections = enrolledCourse.completedSections.length;

    if (completedSections < totalSections) {
      return res.status(403).json({
        message: "Complete all sections before accessing the final quiz",
      });
    }

    // Check if the final quiz is already completed
    if (enrolledCourse.finalQuizCompleted) {
      return res.status(400).json({ message: "Final quiz already completed" });
    }

    // Fetch final quiz (assuming it's stored in the `course` model)
    const finalQuiz = course.finalQuiz; // Adjust this based on your schema

    if (!finalQuiz) {
      return res.status(404).json({ message: "Final quiz not available" });
    }

    res.status(200).json({ finalQuiz });
  } catch (error) {
    console.error("Error fetching final quiz:", error);
    res.status(500).json({ message: "Server error while fetching final quiz" });
  }
};


const completeFinalQuizController = async (req, res) => {
  try {
    const { courseId, score } = req.body;
    const userId = req.user?._id;

    if (!courseId || score === undefined) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (score < 80) {
      return res.status(400).json({ message: "Score below pass mark. Try again." });
    }

    const enrollRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollRecord) {
      return res.status(404).json({ message: "Enrollment record not found" });
    }

    const enrolledCourse = enrollRecord.enrolledCourses.find(
      (course) => course.courseId.toString() === courseId
    );

    if (!enrolledCourse) {
      return res.status(404).json({ message: "Course not enrolled" });
    }

    // Ensure all sections are completed before attempting final quiz
    const course = await CourseModel.findById(courseId);
    const totalSections = course.sections.length;
    const completedSections = enrolledCourse.completedSections.length;

    if (completedSections < totalSections) {
      return res.status(400).json({ message: "Complete all sections before taking the final quiz." });
    }

    // Check if the final quiz was already completed
    if (enrolledCourse.finalQuizCompleted) {
      return res.status(400).json({ message: "Final quiz already completed" });
    }

    // Mark final quiz as completed and store the score
    enrolledCourse.finalQuizCompleted = true;
    enrolledCourse.finalQuizScore = score;

    // Calculate progress (All sections + final quiz)
    const totalSteps = totalSections + 1; // Sections + Final Quiz
    const completedSteps = completedSections + 1; // Since final quiz is now completed

    enrolledCourse.progress = ((completedSteps / totalSteps) * 100).toFixed(2);

    // Mark course as completed if progress is 100%
    if (enrolledCourse.progress == 100) {
      enrolledCourse.courseCompleted = true;
    }

    await enrollRecord.save();

    res.status(200).json({
      message: "Final quiz completed successfully",
      progress: enrolledCourse.progress,
      courseCompleted: enrolledCourse.courseCompleted,
      finalQuizScore: enrolledCourse.finalQuizScore,
    });
  } catch (error) {
    console.error("Error completing final quiz:", error);
    res.status(500).json({ message: "Server error while completing final quiz" });
  }
};


module.exports= {getSectionController, completeSectionController, completeFinalQuizController, getFinalQuizController}