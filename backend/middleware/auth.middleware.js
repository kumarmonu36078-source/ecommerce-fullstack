import jwt from "jsonwebtoken";

export const isAuthenticated = (req, res, next) => {
  try {
    console.log("Cookies:", req.cookies);

    const token = req.cookies?.["jwt-token"];

    console.log("Token:", token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("Decoded User:", decoded);

    req.user = decoded;

    next();

  } catch (error) {
    console.log("JWT Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export const isAuthorized = () => {
  return null;
}