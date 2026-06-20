import User from "../models/User.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../middleware/uploadMiddleware.js";

// @desc  Get all users (Admin)
export const getAllUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;
    const total = await User.countDocuments();
    const users = await User.find().sort("-createdAt").skip(skip).limit(limit);
    res.status(200).json({ success: true, total, count: users.length, page, totalPages: Math.ceil(total / limit), data: users });
  } catch (error) { next(error); }
};

// @desc  Get single user by ID (Admin)
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) { res.status(404); return next(new Error("User not found")); }
    res.status(200).json({ success: true, data: user });
  } catch (error) { next(error); }
};

// @desc  Update user role (Admin)
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!["user", "admin"].includes(role)) {
      res.status(400); return next(new Error("Role must be 'user' or 'admin'"));
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    if (!user) { res.status(404); return next(new Error("User not found")); }
    res.status(200).json({ success: true, message: `User role updated to '${role}'`, data: user });
  } catch (error) { next(error); }
};

// @desc  Delete user (Admin)
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) { res.status(404); return next(new Error("User not found")); }
    if (user.avatar?.public_id) await cloudinary.uploader.destroy(user.avatar.public_id);
    await user.deleteOne();
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) { next(error); }
};

// @desc  Upload/update user avatar
export const uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) { res.status(400); return next(new Error("Please upload an image file")); }
    const user = await User.findById(req.user._id);
    if (user.avatar?.public_id) await cloudinary.uploader.destroy(user.avatar.public_id);

    const result = await uploadToCloudinary(req.file.buffer, "aimor/avatars", [
      { width: 200, height: 200, crop: "fill", gravity: "face" },
    ]);
    user.avatar = { public_id: result.public_id, url: result.secure_url };
    await user.save();

    res.status(200).json({ success: true, message: "Avatar updated successfully", data: { avatar: user.avatar } });
  } catch (error) { next(error); }
};

// @desc  Admin dashboard stats
export const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalProducts, totalOrders, revenueResult, recentOrders, orderStatusBreakdown] =
      await Promise.all([
        User.countDocuments({ role: "user" }),
        Product.countDocuments(),
        Order.countDocuments(),
        Order.aggregate([{ $match: { paymentStatus: "Paid" } }, { $group: { _id: null, total: { $sum: "$totalAmount" } } }]),
        Order.find().sort("-createdAt").limit(5).populate("user", "name email"),
        Order.aggregate([{ $group: { _id: "$orderStatus", count: { $sum: 1 } } }]),
      ]);

    const totalRevenue = revenueResult[0]?.total || 0;
    const statusBreakdown = {};
    orderStatusBreakdown.forEach(({ _id, count }) => { statusBreakdown[_id] = count; });

    res.status(200).json({
      success: true,
      data: { totalUsers, totalProducts, totalOrders, totalRevenue, statusBreakdown, recentOrders },
    });
  } catch (error) { next(error); }
};
