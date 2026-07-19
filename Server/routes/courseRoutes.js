import express from "express";
import {
  createCourse,
  getCourses,
  getCourseById, // ✅ ADD
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";

import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// CREATE
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("image"),
  createCourse
);

// TYPES
router.get("/types", (req, res) => {
  res.json(["Free", "Paid"]);
});

// GET ALL
router.get("/", getCourses);

// ✅ GET SINGLE COURSE
router.get("/:id", getCourseById);

// UPDATE
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("image"),
  updateCourse
);

// DELETE
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteCourse);

export default router;