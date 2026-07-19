import express from "express";
import {
  getPlanner,
  addToPlanner,
  removeFromPlanner,
  updatePlannerStatus,
} from "../controllers/plannerController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ ADD authMiddleware HERE
router.get("/", authMiddleware, getPlanner);
router.post("/:courseId", authMiddleware, addToPlanner);
router.delete("/:courseId", authMiddleware, removeFromPlanner);
router.put("/:courseId", authMiddleware, updatePlannerStatus);

export default router;