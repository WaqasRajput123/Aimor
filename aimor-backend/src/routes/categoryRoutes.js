import { Router } from "express";
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

const router = Router();

// Public routes
router.get("/", getCategories);
router.get("/:id", getCategory);

// Admin-only routes
router.post("/", protect, adminOnly, uploadAvatar, createCategory);
router.put("/:id", protect, adminOnly, uploadAvatar, updateCategory);
router.delete("/:id", protect, adminOnly, deleteCategory);

export default router;
