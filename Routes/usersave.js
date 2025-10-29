import express from "express";
import mongoose from "mongoose";
import User from "../Database/Schema.js";

const router = express.Router();

router.post("/save", async (req, res) => {
  const { name, mobile, gender } = req.body;

  try {
    const user = new User({ name, mobile, gender });
    await user.save();
   return res.json({ success: true,   message: "User saved successfully" });
  } catch (error) {
    console.error("Error saving user:", error);
    res.status(500).json({ error: "Failed to save user" });
  }
});

export default router;
