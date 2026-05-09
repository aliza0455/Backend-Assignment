const express = require("express");
const router = express.Router();

const controller = require("../controllers/studentController");

router.post("/", controller.createStudent);
router.get("/", controller.getStudents);
router.get("/search", controller.searchStudents);
router.get("/:id", controller.getStudentById);
router.put("/:id", controller.updateStudent);
router.patch("/:id", controller.patchStudent);
router.delete("/:id", controller.deleteStudent);
router.patch("/:id/deactivate", controller.deactivateStudent);

module.exports = router;