import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Route imports
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import userRoutes from "./routes/userRoutes.js";

// Error middleware (must be last)
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

// ─── Security Middleware ────────────────────────────────────────────────────

// Set secure HTTP headers (disable CSP to avoid blocking local Vite assets)
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

// Rate limiting — 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: "Too many requests from this IP, please try again after 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", limiter);

// Sanitize data against NoSQL injection attacks
app.use(mongoSanitize());

// ─── Core Middleware ────────────────────────────────────────────────────────

// CORS — allow frontend origin (update in production)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true, // allow cookies
  })
);

// Parse JSON bodies
app.use(express.json({ limit: "10mb" }));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Cookie parser for JWT cookie auth
app.use(cookieParser());

// ─── API Routes ─────────────────────────────────────────────────────────────

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/users", userRoutes);

// Health check
app.get("/api/v1/health", (_req, res) => {
  res.json({
    success: true,
    message: "AIMOR API is live 🚀",
    version: "1.0.0",
  });
});

// ─── Static Files & SPA Frontend ────────────────────────────────────────────

const publicPath = path.join(__dirname, "..", "public");
app.use(express.static(publicPath));

// Fallback for React SPA Routing (e.g. /shop, /cart)
app.get("*", (req, res, next) => {
  if (req.url.startsWith("/api")) {
    return next();
  }
  if (path.extname(req.path)) {
    return next();
  }
  res.sendFile(path.join(publicPath, "index.html"));
});

// ─── Error Handling ──────────────────────────────────────────────────────────

app.use(notFound);
app.use(errorHandler);

export default app;
