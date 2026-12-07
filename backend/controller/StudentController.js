const Student = require("../models/student");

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
module.exports = {getStudents,getStudentById,updateStudentProfile};
