const bcrypt = require("bcrypt");
const Student = require("../models/student");
const JWT = require("jsonwebtoken");
const registerStudent = async (req, res) => {
  try {
    const {
      name,
      registerNumber,
      email,
      password,
      phone,
      hostelBlock,
      roomNumber
    } = req.body;

    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already registered"
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = new Student({
      name,
      registerNumber,
      email,
      password:hashedPassword,
      phone,
      hostelBlock,
      roomNumber
    });

    await student.save();

    res.status(201).json({
      message: "Student Registered Successfully"
    });

  } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          data: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          message: "Email or Register Number already exists",
          data: error.message
        });
    }

    return res.status(500).json({
        success: false,
        message: "Registration failed",
        data: error.message
    });
}
};

const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email or Password"
      });
    }

    const PasswordValid = await bcrypt.compare(
      password,student.password);

    if (!PasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email or Password"
      });
    }

    const token = JWT.sign({
    id: student._id,
    role: "admin"
    },
    process.env.JWT_SECRET,
    {
    expiresIn: process.env.JWT_EXPIRES
    }
   );

    res.status(200).json({
      message: "Login Successful",
      token: token,
      student: {
        _id: student._id,
        name: student.name,
        registerNumber: student.registerNumber,
        email: student.email,
        phone: student.phone,
        hostelBlock: student.hostelBlock,
        roomNumber: student.roomNumber
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      data: error.message
    });
  }
};

const getStudents = async (req,res) => {
  try{
    const students = await Student.find().select("-password");
    res.status(200).json({
      success:true,
      message:"Students Fetched Successfully",
      data:students
    });

  }catch(error){
    res.status(500).json({
      success: false,
      message: "Students data missing"
    });
  }
};

module.exports = { registerStudent, loginStudent , getStudents };
