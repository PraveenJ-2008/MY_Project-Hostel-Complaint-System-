
const Student = require("../models/student");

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

    const student = new Student({
      name,
      registerNumber,
      email,
      password,
      phone,
      hostelBlock,
      roomNumber
    });

    await student.save();

    res.status(201).json({
      message: "Student Registered Successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student || student.password !== password) {
      return res.status(400).json({
        message: "Invalid Email or Password"
      });
    }

    res.status(200).json({
      message: "Login Successful",
      student
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { registerStudent, loginStudent };
