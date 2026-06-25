import express from "express";
import { deleteImage, downloadImage, history, removeBackground } from "../controllers/imageController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post(
  "/remove",
  protect,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "images", maxCount: 10 }
  ]),
  removeBackground
);
router.get("/history", protect, history);
router.delete("/:id", protect, deleteImage);
router.get("/download/:id", protect, downloadImage);

export default router;
