const CourseEnrollModel = require("../model/CourseEnrollModel");
const CourseModel = require("../model/CourseModel");

const enrollCourseController = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user._id;

    // Fetch the course being enrolled
    const course = await CourseModel.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    // Total steps to complete the course = number of sections + final quiz
    const totalSteps = course.sections.length + 1;

    // Find existing enrollment record for the user
    let enrollRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollRecord) {
      enrollRecord = new CourseEnrollModel({
        userId,
        enrolledCourses: [
          {
            courseId,
            completedSections: [],
            progress: 0, // Start at 0%
            finalQuizCompleted: false,
            finalQuizScore: 0,
            courseCompleted: false,
          },
        ],
      });

      await enrollRecord.save();
      return res.status(200).json({
        success: true,
        message: "Course enrolled successfully",
        enrollRecord,
      });
    }

    // Check if already enrolled
    const alreadyEnrolled = enrollRecord.enrolledCourses.some(
      (course) => course.courseId.toString() === courseId
    );

    if (alreadyEnrolled) {
      return res
        .status(400)
        .json({ success: false, message: "Course already enrolled" });
    }

    // Add the new course with unified progress tracking
    enrollRecord.enrolledCourses.push({
      courseId,
      completedSections: [],
      progress: 0, // Start at 0%
      finalQuizCompleted: false,
      finalQuizScore: 0,
      courseCompleted: false,
    });

    await enrollRecord.save();

    res.status(200).json({
      success: true,
      message: "Course enrolled successfully",
      enrollRecord,
    });
  } catch (error) {
    console.error("Error enrolling course:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const unenrollCourseController = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user._id;

    let enrollRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollRecord) {
      return res
        .status(404)
        .json({ success: false, message: "Enrollment record not found" });
    }

    const enrolled = enrollRecord.enrolledCourses.some(
      (course) => course.courseId.toString() === courseId
    );

    if (!enrolled) {
      return res
        .status(400)
        .json({ success: false, message: "Course is not enrolled" });
    }

    // Filter out the course you want to remove
    enrollRecord.enrolledCourses = enrollRecord.enrolledCourses.filter(
      (course) => course.courseId.toString() !== courseId
    );

    await enrollRecord.save();

    res.status(200).json({
      success: true,
      message: "Course enrolled successfully",
      enrollRecord,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getEnrolledCoursesController = async (req, res) => {
  try {
    const userId = req.user._id;

    const enrollmentRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollmentRecord || !enrollmentRecord.enrolledCourses.length) {
      return res.status(404).json({
        success: false,
        message: "No registered courses",
      });
    }

    const courses = await Promise.all(
      enrollmentRecord.enrolledCourses.map(async (course) => {
        const courseRecord = await CourseModel.findById(course.courseId);
        if (!courseRecord) return null;

        return {
          courseId: courseRecord._id,
          courseName: courseRecord.courseName,
          courseDescription: courseRecord.courseDescription,
          courseThumbnail: courseRecord.courseThumbnail.url,
          progress: course.progress,
        };
      })
    );

    const validCourses = courses.filter((course) => course !== null);

    return res.status(200).json({
      success: true,
      message: "Courses retrieved successfully",
      courses: validCourses,
    });
  } catch (error) {
    console.error("Error fetching enrolled courses:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching enrolled courses.",
    });
  }
};

const updateCourseProgress = async (userId, courseId) => {
  try {
    // Fetch user's enrollment record
    const enrollRecord = await CourseEnrollModel.findOne({ userId });

    if (!enrollRecord) return;

    // Find specific enrolled course for the user
    const enrolledCourse = enrollRecord.enrolledCourses.find(
      (course) => course.courseId.toString() === courseId
    );

    if (!enrolledCourse) return;

    // Fetch the total number of sections for this course
    const getCourse = await CourseModel.findById(courseId);
    const totalSections = getCourse.sections.length;

    if (totalSections === 0) {
      enrolledCourse.progress = 100;
      await enrollRecord.save();
      return;
    }

    // Get the number of completed sections
    const completedSectionsCount = enrolledCourse.completedSections.length;

    // Update the course progress percentage
    enrolledCourse.progress = ((completedSectionsCount / totalSections) * 100).toFixed(2);

    await enrollRecord.save();
  } catch (error) {
    console.error("Error updating progress:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating course progress.",
    })
  }
};



module.exports = {
  enrollCourseController,
  getEnrolledCoursesController,
  unenrollCourseController,
  updateCourseProgress,
};
