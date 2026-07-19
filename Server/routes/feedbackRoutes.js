import express from "express";
import {
  getFeedbackByCourse,
  addFeedback,
  deleteFeedback,
  getAllFeedback
} from "../controllers/feedbackController.js";

import roleMiddleware from "../middleware/roleMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET feedback for a course
router.get("/:courseId", getFeedbackByCourse);

// ADD feedback (logged in users)
router.post("/", authMiddleware, addFeedback);
router.delete("/:id", authMiddleware, deleteFeedback);
router.get("/", authMiddleware, roleMiddleware("admin"), getAllFeedback);

export default router;