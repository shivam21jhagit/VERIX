import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

const token = (u) =>
  jwt.sign(
    {
      userId: u._id.toString(),
      role: u.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

router.post("/signup", async (req, res) => {
  try {
    let {
      fullName,
      handle,
      email,
      password,
      role = "STUDENT",
      organization,
    } = req.body;

    // -----------------------------
    // Normalize input
    // -----------------------------
    fullName = fullName?.trim();
    handle = handle?.trim().toLowerCase();
    email = email?.trim().toLowerCase();
    password = password?.trim();

    // -----------------------------
    // Required fields
    // -----------------------------
    if (!fullName || !handle || !email || !password) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    // -----------------------------
    // Full name validation
    // -----------------------------
    if (fullName.length < 2) {
      return res.status(400).json({
        message: "Full name must contain at least 2 characters.",
      });
    }

    if (fullName.length > 60) {
      return res.status(400).json({
        message: "Full name cannot exceed 60 characters.",
      });
    }

    if (!/^[A-Za-z][A-Za-z .'-]*$/.test(fullName)) {
      return res.status(400).json({
        message:
          "Full name can contain only letters, spaces, dots, apostrophes and hyphens.",
      });
    }

    // -----------------------------
    // Handle validation
    // -----------------------------
    if (handle.length < 3) {
      return res.status(400).json({
        message: "Handle must contain at least 3 characters.",
      });
    }

    if (handle.length > 20) {
      return res.status(400).json({
        message: "Handle cannot exceed 20 characters.",
      });
    }

    if (!/^[a-z0-9_]+$/.test(handle)) {
      return res.status(400).json({
        message:
          "Handle can contain only lowercase letters, numbers and underscores.",
      });
    }

    // -----------------------------
    // Email validation
    // -----------------------------
    if (email.length > 120) {
      return res.status(400).json({
        message: "Email address is too long.",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    // -----------------------------
    // Password validation
    // -----------------------------
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    if (password.length > 128) {
      return res.status(400).json({
        message: "Password cannot exceed 128 characters.",
      });
    }

    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({
        message: "Password must contain at least one uppercase letter.",
      });
    }

    if (!/[a-z]/.test(password)) {
      return res.status(400).json({
        message: "Password must contain at least one lowercase letter.",
      });
    }

    if (!/[0-9]/.test(password)) {
      return res.status(400).json({
        message: "Password must contain at least one number.",
      });
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      return res.status(400).json({
        message: "Password must contain at least one special character.",
      });
    }

    // -----------------------------
    // Role validation
    // -----------------------------
    role = role.toUpperCase();

    if (!["STUDENT", "ISSUER", "VERIFIER"].includes(role)) {
      role = "STUDENT";
    }

    // -----------------------------
    // Check duplicate email/handle
    // -----------------------------
    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      return res.status(409).json({
        message: "This email is already registered. Please sign in instead.",
      });
    }

    const existingHandle = await User.findOne({ handle });

    if (existingHandle) {
      return res.status(409).json({
        message: "This handle is already in use. Please choose another one.",
      });
    }

    // -----------------------------
    // Create user
    // -----------------------------
    const user = await User.create({
      fullName,
      handle,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role,
      organization: organization?.trim() || "",
    });

    return res.status(201).json({
      token: token(user),
      user: user.toSafeJSON(),
    });
  } catch (e) {
    console.error("VERIX signup error:", e);

    return res.status(500).json({
      message:
        process.env.NODE_ENV === "production"
          ? "Unable to create your identity right now. Please try again."
          : `Signup failed: ${e.message}`,
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const normalizedIdentifier = identifier?.trim().toLowerCase();

    const user = await User.findOne({
      $or: [
        { email: normalizedIdentifier },
        { handle: normalizedIdentifier },
      ],
    });

    if (
      !user ||
      !(await user.comparePassword(password))
    ) {
      return res.status(401).json({
        message: "Invalid email/handle or password.",
      });
    }

    return res.json({
      token: token(user),
      user: user.toSafeJSON(),
    });
  } catch (e) {
    console.error("VERIX login error:", e);

    return res.status(500).json({
      message:
        process.env.NODE_ENV === "production"
          ? "Unable to sign in right now. Please try again."
          : `Login failed: ${e.message}`,
    });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  const u = await User.findById(req.userId);

  if (!u) {
    return res.status(404).json({
      message: "User not found.",
    });
  }

  res.json({
    user: u.toSafeJSON(),
  });
});

export default router;