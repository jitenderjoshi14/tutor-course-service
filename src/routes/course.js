const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");
const categoryController = require("../controllers/categoryController");

// Create course
router.post("/create", courseController.createCourse);

// Get courses (with optional filtering)
router.get("/courses", courseController.getAllCourses);
router.get("/course/:id", courseController.getCourse);
router.put("/courses/:id", courseController.editCourse);
router.delete("/courses/:id", courseController.deleteCourse);


// Get categories
router.get("/categories", categoryController.getAllCategories);
router.post("/category", categoryController.createCategory);
router.put("/categories/:id", categoryController.editCategory);
router.delete("/category/:id", categoryController.deleteCategory);

module.exports = router;
