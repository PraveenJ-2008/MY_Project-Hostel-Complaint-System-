const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength:[3, "Name must contain 3 letters"]
  },

  registerNumber: {
    type: String,
    required: true,
    unique: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true,
    minlength:[8, "Password must contain 8 Characters"]
  },

  phone: {
    type: String,
    required: true
  },

  hostelBlock: {
    type: String,
    required: true
  },

  roomNumber: {
    type: String,
    required: true
  },

  role:{
    type:String,
    default:"student"
  },
  
  profilePhotoKey: {
    type: String,
    default: null
}
});

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;