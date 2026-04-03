import jwt from "jsonwebtoken";
import { serverError } from "./responseHandler.js";

const NODE_ENV = process.env.NODE_ENV || "development";

export const generateCookieAndToken = (userId, res) => {
  try {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      secure: NODE_ENV === "production",
      sameSite: NODE_ENV === "production" ? "none" : "strict",
    });

    return token;
  } catch (error) {
    serverError(res, 500, "Error Creating Token.");
    return;
  }
};
