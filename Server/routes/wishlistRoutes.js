import express from "express";
import { addToWishlist, getWishlist, removeFromWishlist } from "../controllers/wishlistController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getWishlist);
router.post("/:courseId", authMiddleware, addToWishlist);
router.delete("/:courseId", authMiddleware, removeFromWishlist);

export default router;