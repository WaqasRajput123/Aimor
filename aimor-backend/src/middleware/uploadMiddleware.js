import multer from "multer";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

// ─── Store files in memory first, then stream to Cloudinary ─────────────────
const memoryStorage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed (jpg, jpeg, png, webp)"), false);
  }
};

// ─── Helper: Upload a buffer to Cloudinary via stream ────────────────────────
export const uploadToCloudinary = (buffer, folder, transformation = []) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        allowed_formats: ["jpg", "jpeg", "png", "webp"],
        transformation,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

// ─── Multer instances ────────────────────────────────────────────────────────

// Up to 5 product images (memory storage → we stream to Cloudinary in the controller)
export const uploadProductImages = multer({
  storage: memoryStorage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
}).array("images", 5);

// Single avatar upload
export const uploadAvatar = multer({
  storage: memoryStorage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
}).single("avatar");
