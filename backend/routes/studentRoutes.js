const express = require("express");
const router = express.Router();

const {getStudents,getStudentById,updateStudentProfile,uploadProfilePhoto,getProfilePhoto} = require("../controller/StudentController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const uploadimage = require("../middleware/uploadmiddleware");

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

router.patch(
  "/updateStudentProfile",
  authmiddleware,
  authorizedrole("admin"),
  updateStudentProfile
);

router.post(
  "/uploadprofilephoto",
  authmiddleware,
  uploadimage.single("profilePhoto"),
  uploadProfilePhoto
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports = router;
