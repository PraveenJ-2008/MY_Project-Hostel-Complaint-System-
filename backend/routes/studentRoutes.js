const express = require("express");
const router = express.Router();

const {getStudents,getStudentById} = require("../controller/StudentController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get(
  "/getStudents",
  authmiddleware,
  authorizedrole("admin"),
  getStudents
);

router.get(
  "/getStudentById",
  authmiddleware,
  getStudentById
);

module.exports = router;
