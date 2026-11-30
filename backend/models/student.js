const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  registerNumber: String,
  email: String,
  password: String,
  phone: String,
  hostelBlock: String,
  roomNumber: String
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;