import express from "express";
import {
  createOrder,
  getOrders,
  getAllOrders,
  updateOrderStatus
} from "../controllers/orderController.js";

import auth from "../middleware/authMiddleware.js";
import role from "../middleware/roleMiddleware.js"; // 👈 make sure this exists

const router = express.Router();

// USER
router.post("/", auth, createOrder);
router.get("/", auth, getOrders);

// ADMIN
router.get("/admin", auth, role("admin"), getAllOrders);
router.put("/:id/status", auth, role("admin"), updateOrderStatus);

export default router;