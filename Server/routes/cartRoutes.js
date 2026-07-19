import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
} from "../controllers/cartController.js";

import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, getCart);
router.post("/:courseId", auth, addToCart);
router.delete("/:courseId", auth, removeFromCart);

export default router;