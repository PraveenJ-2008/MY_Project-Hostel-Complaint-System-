const Student = require("../models/student");
const crypto = require("crypto");

const {
    PutObjectCommand,
    GetObjectCommand
} = require("@aws-sdk/client-s3");

const s3 = require("../config/s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const getStudents = async (req,res, next) => {
  try{
    const students = await Student.find().select("-password");
    res.status(200).json({
      success:true,
      message:"Students Fetched Successfully",
      data:students
    });

  } catch (error) {
  next(error);
}}

const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.user.id).select("-password");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student Fetched Successfully",
      data: student
    });
  } catch (error) {
    next(error);
  }
};

const updateStudentProfile = async (req, res, next) => {
  try {
    const { id, name,email,phone, hostelBlock, roomNumber } = req.body;

    const update = {};

    if (id === undefined) {
      return res.status(400).json({
        success: false,
        message: "Need Id to update"
      });
    }

    if (name != undefined) update.name = name;
    if (phone != undefined) update.phone = phone;
    if (hostelBlock != undefined) update.hostelBlock = hostelBlock;
    if (roomNumber != undefined) update.roomNumber = roomNumber;
    if (email != undefined) update.email = email;

    if (Object.keys(update).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No new data to update"
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      update,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student profile updated successfully",
      data: updatedStudent
    });

  } catch (error) {
    next(error);
  }
};

const uploadProfilePhoto = async (req, res, next) => {
  try {
    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    // Generate a unique filename
    const fileExtension = req.file.mimetype.split("/")[1];

    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    // Upload image to S3
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);

    // Save image key in MongoDB
    const updatedStudent = await Student.findByIdAndUpdate(
      req.user.id,
      {
        profilePhotoKey: fileName
      },
      {
        new: true
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    // Send success response
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);
    next(error);
  }
};

const getProfilePhoto = async (req, res, next) => {
  try {
    const student = await Student.findById(req.user.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    if (!student.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: student.profilePhotoKey
    });

    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {getStudents,getStudentById,updateStudentProfile,uploadProfilePhoto,getProfilePhoto};
