
const express = require("express");

const router = express.Router();

const {registerStudent,loginStudent,getStudents} = require("../controller/StudentController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.get(
  "/getStudents",
  authmiddleware,
  authorizedrole("admin"),
  getStudents
);

module.exports = router;
