import jwt from "jsonwebtoken";

/**
 * Generate a JWT token, set it as an httpOnly cookie, and return it.
 * @param {object} res - Express response object
 * @param {string} userId - MongoDB user _id
 * @returns {string} The signed JWT token
 */
const generateToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

  // Cookie expiry: parse JWT_EXPIRE (e.g. "7d" → 7 days in ms)
  const days = parseInt(process.env.JWT_EXPIRE || "7", 10);

  res.cookie("token", token, {
    httpOnly: true,                          // Not accessible via JS
    secure: process.env.NODE_ENV === "production", // HTTPS only in prod
    sameSite: "strict",
    maxAge: days * 24 * 60 * 60 * 1000,     // Convert days to ms
  });

  return token;
};

export default generateToken;
