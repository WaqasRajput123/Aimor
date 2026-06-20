/**
 * 404 Not Found handler — catches any unmatched routes.
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Global error handler middleware.
 * Handles Mongoose validation errors, JWT errors, cast errors, etc.
 */
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Internal Server Error";

  // ─── Mongoose CastError (invalid ObjectId) ───────────────────────────────
  if (err.name === "CastError") {
    message = `Resource not found. Invalid ID: ${err.value}`;
    statusCode = 404;
  }

  // ─── Mongoose Duplicate Key Error ─────────────────────────────────────────
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate value for field: ${field}. Please use a different value.`;
    statusCode = 400;
  }

  // ─── Mongoose Validation Error ────────────────────────────────────────────
  if (err.name === "ValidationError") {
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
    statusCode = 400;
  }

  // ─── JWT Errors ───────────────────────────────────────────────────────────
  if (err.name === "JsonWebTokenError") {
    message = "Invalid token. Please login again.";
    statusCode = 401;
  }

  if (err.name === "TokenExpiredError") {
    message = "Your session has expired. Please login again.";
    statusCode = 401;
  }

  // ─── Cloudinary Errors ───────────────────────────────────────────────────
  if (err.http_code) {
    message = `Cloudinary error: ${err.message}`;
    statusCode = err.http_code;
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Include stack trace only in development
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};
