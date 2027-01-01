const { registerUser, loginUser } = require("../services/authService");
const { findUserById } = require("../models/userModel");

// Register a new user
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    // Create user account
    const user = await registerUser(name, email, password);

    return res.status(201).json({
      success: true,
      message: "Registration successful. Please log in.",
      user,
    });
  } catch (error) {
    console.error("Registration Error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Login an existing user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Verify user credentials and generate JWT
    const { user, token } = await loginUser(email, password);

    // Create HTTP-only session cookie
    res.cookie("samachar_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (error) {
    console.error("Login Error:", error.message);

    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

// Get currently logged-in user
const getMe = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get User Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to get user information",
    });
  }
};

const logout = (req, res) => {
  res.clearCookie("samachar_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res.status(200).json({
    success: true,
    message: "Logout Successfully!",
  });
};
module.exports = {
  register,
  login,
  getMe,
  logout,
};
