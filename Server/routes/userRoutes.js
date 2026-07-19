import express from "express";
import { getUsers, deleteUser, getProfile, updateProfile, getPurchasedCourses } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ GET all users
router.get("/", getUsers);

// ✅ DELETE user
router.delete("/:id", deleteUser);

router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.get("/purchased", authMiddleware, getPurchasedCourses);
export default router;