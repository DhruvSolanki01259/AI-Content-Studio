import {
  checkAuth,
  login,
  logout,
  signup,
} from "../controllers/auth.controllers.js";
import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/me", protectRoute, checkAuth);

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

export default router;
