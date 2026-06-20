import Order from "../models/Order.js";
import Product from "../models/Product.js";

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Create a new order
// @route   POST /api/v1/orders
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
export const createOrder = async (req, res, next) => {
  try {
    const { products, shippingAddress, paymentMethod, shippingCost, discount } = req.body;

    if (!products || products.length === 0) {
      res.status(400);
      return next(new Error("No products in the order"));
    }

    if (!shippingAddress || !paymentMethod) {
      res.status(400);
      return next(new Error("Shipping address and payment method are required"));
    }

    // Validate each product and calculate subtotal
    let subtotal = 0;
    const orderItems = [];

    for (const item of products) {
      const dbProduct = await Product.findById(item.product);

      if (!dbProduct) {
        res.status(404);
        return next(new Error(`Product not found: ${item.product}`));
      }

      if (dbProduct.stock < item.quantity) {
        res.status(400);
        return next(
          new Error(`Insufficient stock for "${dbProduct.name}". Available: ${dbProduct.stock}`)
        );
      }

      const price = dbProduct.discountPrice > 0 ? dbProduct.discountPrice : dbProduct.price;

      orderItems.push({
        product: dbProduct._id,
        name: dbProduct.name,
        image: dbProduct.images[0]?.url || "",
        price,
        quantity: item.quantity,
        size: item.size || null,
        color: item.color || null,
      });

      subtotal += price * item.quantity;
    }

    const shipping = shippingCost || 0;
    const disc = discount || 0;
    const totalAmount = subtotal + shipping - disc;

    const order = await Order.create({
      user: req.user._id,
      products: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingCost: shipping,
      discount: disc,
      totalAmount,
    });

    // Deduct stock for each product
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get logged-in user's orders
// @route   GET /api/v1/orders/my-orders
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort("-createdAt")
      .populate("products.product", "name images");

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single order by ID
// @route   GET /api/v1/orders/:id
// @access  Private (owner or admin)
// ─────────────────────────────────────────────────────────────────────────────
export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("products.product", "name images");

    if (!order) {
      res.status(404);
      return next(new Error("Order not found"));
    }

    // Only the order owner or an admin can view it
    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      res.status(403);
      return next(new Error("Not authorized to view this order"));
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all orders (Admin)
// @route   GET /api/v1/orders
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const getAllOrders = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) filter.orderStatus = req.query.status;
    if (req.query.paymentStatus) filter.paymentStatus = req.query.paymentStatus;

    const total = await Order.countDocuments(filter);
    const orders = await Order.find(filter)
      .sort("-createdAt")
      .skip(skip)
      .limit(limit)
      .populate("user", "name email");

    res.status(200).json({
      success: true,
      total,
      count: orders.length,
      page,
      totalPages: Math.ceil(total / limit),
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update order status (Admin)
// @route   PUT /api/v1/orders/:id/status
// @access  Admin
// ─────────────────────────────────────────────────────────────────────────────
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus, paymentStatus, notes } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404);
      return next(new Error("Order not found"));
    }

    // Update status fields if provided
    if (orderStatus) {
      order.orderStatus = orderStatus;

      // Set timestamp for the new status
      if (orderStatus === "Shipped") order.shippedAt = new Date();
      if (orderStatus === "Delivered") order.deliveredAt = new Date();
      if (orderStatus === "Cancelled") order.cancelledAt = new Date();
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
      if (paymentStatus === "Paid") order.paidAt = new Date();
    }

    if (notes) order.notes = notes;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};
