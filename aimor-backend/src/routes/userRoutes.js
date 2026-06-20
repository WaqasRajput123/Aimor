import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  uploadAvatar as uploadUserAvatar,
  getDashboardStats,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

const router = Router();

// Private — current user's avatar upload
router.put("/avatar", protect, uploadAvatar, uploadUserAvatar);

// Admin dashboard stats
router.get("/admin/dashboard", protect, adminOnly, getDashboardStats);

// Admin user management
router.get("/", protect, adminOnly, getAllUsers);
router.get("/:id", protect, adminOnly, getUserById);
router.put("/:id/role", protect, adminOnly, updateUserRole);
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
