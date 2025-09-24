const CourseModel = require("../model/CourseModel");
const { uploadToCloudinary } = require("../helper/cloudinaryHelper");
const {
  extractTextAndQuestionsFromPDF,
} = require("../helper/extractFullCourse");
const cloudinary = require("../config/cloudinary");
const CourseEnrollModel = require('../model/CourseEnrollModel')
const fs = require("fs");
const postCourse__controller = async (req, res, next) => {
  try {
    const {  courseDescription, courseName } = req.body;

    if (  !courseDescription || !courseName || !req.files) {
      return res.status(400).json({
        error: "Please Provide All Information",
      });
    }

    //console.log(pic.secure_url)
    const thumbnailFile = req.files.courseThumbnail?.[0]; // Image
    const pdfFile = req.files.courseFile?.[0]; // PDF

    //const url = req.protocol + "://" + req.get("host");
    if (!thumbnailFile || !pdfFile) {
      return res
        .status(400)
        .json({ error: "Both thumbnail and course file are required" });
    }

    // Upload files to Cloudinary
    const [thumbnailUpload, pdfUpload] = await Promise.all([
      uploadToCloudinary(thumbnailFile.path),
      uploadToCloudinary(pdfFile.path),
    ]);

    // Extract text and questions from PDF
    const sectionAndQuiz = await extractTextAndQuestionsFromPDF(
      pdfFile.path,
      "output.json",
      "output.txt",
      5 // Number of pages per section
    );

    if (!sectionAndQuiz.sections || sectionAndQuiz.sections.length === 0) {
      return res
        .status(400)
        .json({ error: "Failed to extract sections from PDF" });
    }

    const course = new CourseModel({
      courseName,
      courseDescription,
      courseThumbnail: {
        url: thumbnailUpload.url,
        publicId: thumbnailUpload.public_id,
      },
      courseFile: {
        url: pdfUpload.url,
        publicId: pdfUpload.public_id,
      },
      sections: sectionAndQuiz.sections,
      finalQuiz: sectionAndQuiz.fullTextQuestions,
      createdAt: req.user._id,
    });
    // console.log(course)
    await course.save();
    return res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({
      error: "Something went wrong",
    });
  }
};

const getCourses__controller = async (req, res, next) => {
  try {
    const courses = await CourseModel.find().populate(
      "createdAt",
      "role _id userName email"
    );
    return res.status(200).json({
      courses,
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({
      error: "Something went wrong",
    });
  }
};

const getOneCourse__controller = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id; // Get authenticated user ID if available

    let course = await CourseModel.findOne({ _id: courseId });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Fetch enrollment record
    const enrollRecord = await CourseEnrollModel.findOne({ userId });

    const isEnrolled = enrollRecord?.enrolledCourses.some(
      (course) => course.courseId.toString() === courseId
    );

    if (isEnrolled) {
      return res.status(200).json({ course }); // Return full course details if enrolled
    } 

    // Return only section headers if not enrolled
    const sectionHeaders = course.sections.map((section) => ({
      sectionId: section._id,
      title: section.title,
    }));

    console.log(sectionHeaders);
    

    const courseWithSections = {
      courseName: course.courseName,
      courseDescription: course.courseDescription,
      courseThumbnail: course.courseThumbnail.url,
      sections: sectionHeaders,
    }
    res.status(200).json({
      success: true,
      message: "Course details retrieved",
      course: courseWithSections
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Something went wrong" });
  }
};


const deleteCourse__Controller = async (req, res) => {
  try {
    const courseId = req.params.id;

    // Fetch the course by ID
    const course = await CourseModel.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Delete assets from Cloudinary if they exist
    await Promise.all([
      course.courseThumbnail?.publicId && cloudinary.uploader.destroy(course.courseThumbnail.publicId),
      course.courseFile?.publicId && cloudinary.uploader.destroy(course.courseFile.publicId),
    ]);

    // Delete the course from the database
    await CourseModel.findByIdAndDelete(courseId);

    return res.status(200).json({
      success: true,
      message: "Deleted course successfully",
    });

  } catch (err) {
    console.error("Error deleting course:", err);
    return res.status(500).json({
      error: "Something went wrong",
    });
  }
};



module.exports = {
  postCourse__controller,
  getCourses__controller,
  getOneCourse__controller,
  deleteCourse__Controller
};
