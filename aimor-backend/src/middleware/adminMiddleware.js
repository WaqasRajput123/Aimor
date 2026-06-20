/**
 * Admin-only route guard.
 * Must be used AFTER the `protect` middleware.
 */
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  res.status(403);
  next(new Error("Access denied. Admins only."));
};
