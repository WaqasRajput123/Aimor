import Category from "../models/Category.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../middleware/uploadMiddleware.js";

// @desc  Get all categories — Public
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort("name");
    res.status(200).json({ success: true, count: categories.length, data: categories });
  } catch (error) { next(error); }
};

// @desc  Get single category — Public
export const getCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findOne({
      $or: [{ _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }, { slug: id }],
    });
    if (!category) { res.status(404); return next(new Error("Category not found")); }
    res.status(200).json({ success: true, data: category });
  } catch (error) { next(error); }
};

// @desc  Create category — Admin
export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) { res.status(400); return next(new Error("Category name is required")); }

    let image;
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, "aimor/categories");
      image = { public_id: result.public_id, url: result.secure_url };
    }

    const category = await Category.create({ name, description, image });
    res.status(201).json({ success: true, message: "Category created successfully", data: category });
  } catch (error) { next(error); }
};

// @desc  Update category — Admin
export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) { res.status(404); return next(new Error("Category not found")); }

    if (req.file) {
      if (category.image?.public_id) await cloudinary.uploader.destroy(category.image.public_id);
      const result = await uploadToCloudinary(req.file.buffer, "aimor/categories");
      category.image = { public_id: result.public_id, url: result.secure_url };
    }

    const { name, description, isActive } = req.body;
    if (name !== undefined) category.name = name;
    if (description !== undefined) category.description = description;
    if (isActive !== undefined) category.isActive = isActive;

    const updated = await category.save();
    res.status(200).json({ success: true, message: "Category updated successfully", data: updated });
  } catch (error) { next(error); }
};

// @desc  Delete category — Admin
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) { res.status(404); return next(new Error("Category not found")); }
    if (category.image?.public_id) await cloudinary.uploader.destroy(category.image.public_id);
    await category.deleteOne();
    res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (error) { next(error); }
};
