const express = require("express");
const router = express.Router();
const User = require("../models/User");

// SIGNUP
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const user = new User({ name, email, password });
  await user.save();

  res.send("Signup successful ✅");
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || !(await user.comparePassword(password))) {
    return res.send("Invalid credentials ❌");
  }

  res.send("Login successful ✅");
});

// FORGOT PASSWORD
router.post("/forgot-password", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.send("User not found ❌");

  const token = user.getResetToken();
  await user.save();

  console.log(`RESET LINK: http://localhost:3000/reset-password/${token}`);

  res.send("Check terminal for reset link ✅");
});

// RESET PASSWORD
router.post("/reset-password/:token", async (req, res) => {
  const user = await User.findOne({
    resetPasswordToken: req.params.token,
    resetPasswordExpire: { $gt: Date.now() }
  });

  if (!user) return res.send("Token expired ❌");

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.send("Password reset successful ✅");
});

module.exports = router;