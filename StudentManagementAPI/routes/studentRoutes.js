const express = require("express");

const router = express.Router();

const {
    createStudent,
    getStudents,
    getStudentById,
    searchStudents,
    updateStudent,
    patchStudent,
    deleteStudent,
    deactivateStudent
}
= require("../controllers/studentController");



router.post("/", createStudent);

router.get("/", getStudents);

router.get("/search", searchStudents);

router.get("/:id", getStudentById);

router.put("/:id", updateStudent);

router.patch("/:id", patchStudent);

router.delete("/:id", deleteStudent);

router.patch("/:id/deactivate", deactivateStudent);


module.exports = router;