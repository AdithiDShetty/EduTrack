import express from "express";
import { register, loginAdmin, registerAdmin, loginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", loginUser);
router.post("/admin/register", registerAdmin);
router.post("/admin/login", loginAdmin);
export default router;