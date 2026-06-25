import express from "express";
import { deleteUser, stats, users } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, adminOnly);
router.get("/users", users);
router.get("/stats", stats);
router.delete("/user/:id", deleteUser);

export default router;
