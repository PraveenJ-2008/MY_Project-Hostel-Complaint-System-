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
module.exports = {getStudents,getStudentById };
