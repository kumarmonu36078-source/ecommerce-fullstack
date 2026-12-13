import User from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signupUser = async (req, res) => {
  try {
    const { fullName, email, password, phoneNumber, address } = req.body;

    if (!password || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName: fullName?.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phoneNumber: phoneNumber?.trim(),
      address,
    });

    const userObj = user.toObject();
    delete userObj.password;

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user: userObj,
    });
  } catch (error) {
    console.error("Signup Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create user",
      error: error.message,
    });
  }
};


export const signinUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.fullName,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("jwt-token", token, {
      httpOnly: true,
      secure: true,
      sameSite: isProduction ? "none" : "lax",
      path: "/",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "User signed in successfully",
      user: {
        id: user._id,
        email: user.email,
        name: user.fullName,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Signin Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};



export const getCurrentUser = async (req, res, next) => {

    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json(user);

    next();
}

export const logout = async (req, res) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.clearCookie("jwt-token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "User has been logged out",
  });
};



export const updateUserProfile = async (req, res) => {
  try {
    const {
      fullName,
      email,
      mobile,
      address,
      country,
      city,
      state,
      zipCode,
    } = req.body;

    // JWT payload se logged-in user ID
    const userId = req.user.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication required",
      });
    }

    // Validate required fields
    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !mobile?.trim() ||
      !address?.trim() ||
      !country?.trim() ||
      !city?.trim() ||
      !state?.trim() ||
      !zipCode?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Find logged-in user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check duplicate email
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
      _id: { $ne: userId },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Update basic information
    user.fullName = fullName.trim();
    user.email = email.trim().toLowerCase();
    user.phoneNumber = mobile.trim();

    // Update address
    user.address = {
      street: address.trim(),
      country: country.trim(),
      city: city.trim(),
      state: state.trim(),
      zipCode: zipCode.trim(),
    };

    // Save updated user
    await user.save();

    // Remove password from response
    const updatedUser = await User.findById(userId).select("-password");

    return res.status(200).json({
      success: true,
      message: "User information updated successfully",
      user: updatedUser,
      userId: updatedUser._id,
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update user",
    });
  }
};
