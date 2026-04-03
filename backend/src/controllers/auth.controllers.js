import {
  errorHandler,
  serverError,
  successHandler,
} from "../utils/responseHandler.js";
import User from "../models/user,model.js";
import bcrypt from "bcryptjs";
import { generateCookieAndToken } from "../utils/generateCookieAndToken.js";

export const checkAuth = async (req, res) => {
  // console.log("Check Auth");
  try {
    return successHandler(res, 200, "User Exists.", req.user, null);
  } catch (error) {
    serverError(res, 500, "Internal Server Error.");
    return;
  }
};

export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // Check all the fields
    if (!fullname || !email || !password) {
      return errorHandler(res, 400, "All fields are Required.");
    }

    // Validate email
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return errorHandler(res, 400, "Invalid email format");
    }

    // Check existing user
    const user = await User.findOne({ email });
    if (user) {
      return errorHandler(res, 400, "User already exists.");
    }

    // Check password length for security
    if (password.length < 6) {
      return errorHandler(res, 400, "Password must be at least 6 characters.");
    }

    // Hashing Password
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ fullname, email, password: hashedPassword });
    await newUser.save();

    // Create User Token
    const token = generateCookieAndToken(newUser._id, res);

    // Return Success
    return successHandler(
      res,
      201,
      "User created successfully.",
      newUser,
      token,
    );
  } catch (error) {
    console.error("Error in Signup: ", error.message);
    serverError(res, 500, "Internal Server Error.");
    return;
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check fields
    if (!email || !password) {
      return errorHandler(res, 400, "All fields are required.");
    }

    // Validate Email
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return errorHandler(res, 400, "Invalid email format");
    }

    // Check User exists or not
    const user = await User.findOne({ email });
    if (!user) {
      return errorHandler(res, 404, "User not found.");
    }

    // Match Password
    const matchedPassword = await bcrypt.compare(password, user.password);
    if (!matchedPassword) {
      return errorHandler(res, 400, "Incorrect password.");
    }

    // Create token
    const token = generateCookieAndToken(user._id, res);

    // Return success
    return successHandler(res, 200, "Loggedin successful.", user, token);
  } catch (error) {
    console.error("Error in Login: ", error.message);
    serverError(res, 500, "Internal Server Error.");
    return;
  }
};

export const logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    return successHandler(
      res,
      200,
      "User logged out successfully.",
      null,
      null,
    );
  } catch (error) {
    console.error("Error in Logout: ", error.message);
    serverError(res, 500, "Internal Server Error.");
    return;
  }
};
