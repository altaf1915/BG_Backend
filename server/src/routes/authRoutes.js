import express from "express";
import { body } from "express-validator";
import { login, logout, profile, register, updateProfile } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
    body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
  ],
  register
);
router.post("/login", [body("email").isEmail().normalizeEmail(), body("password").notEmpty()], login);
router.post("/logout", logout);
router.get("/profile", protect, profile);
router.put("/profile", protect, updateProfile);

export default router;
