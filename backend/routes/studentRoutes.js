
const express = require("express");

const router = express.Router();

const {registerStudent,loginStudent,getStudents} = require("../controller/StudentController");

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get("/getStudents", getStudents);

module.exports = router;
