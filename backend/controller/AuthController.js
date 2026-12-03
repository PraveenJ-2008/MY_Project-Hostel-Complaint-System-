const bcrypt = require("bcrypt");
const Student = require("../models/student");
const JWT = require("jsonwebtoken");


const registerStudent = async (req, res,next) => {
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

    next(error);
}
};

const loginStudent = async (req, res, next) => {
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
    role: student.role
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

  } catch(error){
        next(error);
    }
};

module.exports = {registerStudent,loginStudent};