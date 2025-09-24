const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (filePath) => {
  try {
    console.log("Starting upload to Cloudinary...");

    // Use chunked upload for large files
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto", // Automatically detect the file type (image, video, etc.)
      chunk_size: 6000000, // 6MB chunks for large files
    });

    console.log("Upload successful:", result);
    return {
      url: result.secure_url,
      public_id: result.public_id,
    };
  } catch (error) {
    console.error("Error while uploading to cloudinary", error);
    throw new Error("Error while uploading to cloudinary");
  }
};

module.exports = { uploadToCloudinary };
