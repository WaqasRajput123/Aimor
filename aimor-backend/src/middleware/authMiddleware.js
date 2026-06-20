import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * Protect routes — verifies JWT from httpOnly cookie or Authorization header.
 * Attaches the authenticated user to req.user.
 */
export const protect = async (req, res, next) => {
  let token;

  // 1. Try cookie first (preferred for web clients)
  if (req.cookies?.token) {
    token = req.cookies.token;
  }
  // 2. Fall back to Bearer token in Authorization header (for API clients)
  else if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    res.status(401);
    return next(new Error("Not authorized. No token provided."));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (exclude password)
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      res.status(401);
      return next(new Error("User belonging to this token no longer exists."));
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};
