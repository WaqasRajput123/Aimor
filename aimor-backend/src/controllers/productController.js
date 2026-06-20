import Product from "../models/Product.js";
import Category from "../models/Category.js";
import APIFeatures from "../utils/apiFeatures.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../middleware/uploadMiddleware.js";

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all products (with search, filter, sort, pagination)
// @route   GET /api/v1/products
// @access  Public
// Query params: keyword, category, price[gte], price[lte], sort, page, limit, featured
// ─────────────────────────────────────────────────────────────────────────────
export const getProducts = async (req, res, next) => {
  try {
    const query = { ...req.query };
    if (query.category && !query.category.match(/^[0-9a-fA-F]{24}$/)) {
      const foundCategory = await Category.findOne({
        $or: [{ name: query.category }, { slug: query.category.toLowerCase() }],
      });
      if (foundCategory) {
        query.category = foundCategory._id;
      } else {
        return res.status(200).json({
          success: true,
          totalCount: 0,
          count: 0,
          page: 1,
          totalPages: 0,
          data: [],
        });
      }
    }

    const totalCount = await Product.countDocuments(query.category ? { category: query.category } : {});

    const features = new APIFeatures(
      Product.find().populate("category", "name slug"),
      query
    )
      .search()
      .filter()
      .sort()
      .paginate();

    const products = await features.query;
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;

    res.status(200).json({
      success: true,
      totalCount,
      count: products.length,
      page,
      totalPages: Math.ceil(totalCount / limit),
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get featured products
// @route   GET /api/v1/products/featured
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
export const getFeaturedProducts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 8;
    const products = await Product.find({ featured: true })
      .populate("category", "name slug")
      .limit(limit)
      .sort("-createdAt");

    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single product by ID or slug
// @route   GET /api/v1/products/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
export const getProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findOne({
      $or: [
        { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null },
        { slug: id },
      ],
    })
      .populate("category", "name slug")
      .populate("reviews.user", "name avatar");

    if (!product) {
      res.status(404);
      return next(new Error("Product not found"));
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create a new product
// @route   POST /api/v1/products
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const createProduct = async (req, res, next) => {
  try {
    const {
      name, description, price, discountPrice,
      stock, sizes, colors, category, featured,
    } = req.body;

    if (!name || !description || !price || !category) {
      res.status(400);
      return next(new Error("Name, description, price, and category are required"));
    }

    // Upload each image buffer to Cloudinary
    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, "aimor/products", [
          { width: 800, height: 800, crop: "limit", quality: "auto" },
        ]);
        images.push({ public_id: result.public_id, url: result.secure_url });
      }
    }

    let categoryId = category;
    if (category && !category.match(/^[0-9a-fA-F]{24}$/)) {
      const foundCategory = await Category.findOne({
        $or: [{ name: category }, { slug: category.toLowerCase() }],
      });
      if (!foundCategory) {
        res.status(400);
        return next(new Error(`Category not found: ${category}`));
      }
      categoryId = foundCategory._id;
    }

    const product = await Product.create({
      name,
      description,
      price,
      discountPrice: discountPrice || 0,
      stock: stock || 0,
      sizes: sizes ? (Array.isArray(sizes) ? sizes : sizes.split(",")) : [],
      colors: colors ? (Array.isArray(colors) ? colors : colors.split(",")) : [],
      category: categoryId,
      images,
      featured: featured === "true" || featured === true,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update a product
// @route   PUT /api/v1/products/:id
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error("Product not found"));
    }

    // If new images uploaded, delete old ones and replace
    if (req.files && req.files.length > 0) {
      for (const img of product.images) {
        await cloudinary.uploader.destroy(img.public_id);
      }
      product.images = [];
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, "aimor/products", [
          { width: 800, height: 800, crop: "limit", quality: "auto" },
        ]);
        product.images.push({ public_id: result.public_id, url: result.secure_url });
      }
    }

    const fields = ["name", "description", "price", "discountPrice", "stock", "featured"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });

    if (req.body.category !== undefined) {
      let catId = req.body.category;
      if (catId && !catId.match(/^[0-9a-fA-F]{24}$/)) {
        const found = await Category.findOne({
          $or: [{ name: catId }, { slug: catId.toLowerCase() }],
        });
        if (found) {
          catId = found._id;
        }
      }
      product.category = catId;
    }

    if (req.body.sizes) {
      product.sizes = Array.isArray(req.body.sizes) ? req.body.sizes : req.body.sizes.split(",");
    }
    if (req.body.colors) {
      product.colors = Array.isArray(req.body.colors) ? req.body.colors : req.body.colors.split(",");
    }

    const updated = await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Delete a product
// @route   DELETE /api/v1/products/:id
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error("Product not found"));
    }

    for (const img of product.images) {
      await cloudinary.uploader.destroy(img.public_id);
    }
    await product.deleteOne();

    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create / update product review
// @route   POST /api/v1/products/:id/reviews
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
export const createProductReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || !comment) {
      res.status(400);
      return next(new Error("Rating and comment are required"));
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      return next(new Error("Product not found"));
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      alreadyReviewed.rating = Number(rating);
      alreadyReviewed.comment = comment;
    } else {
      product.reviews.push({
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
      });
    }

    product.calculateRatings();
    await product.save();

    res.status(201).json({
      success: true,
      message: alreadyReviewed ? "Review updated" : "Review added",
    });
  } catch (error) {
    next(error);
  }
};
