const express = require("express");
const router = express.Router();
const Support = require("../models/Support");

// page
router.get("/support", (req, res) => {
  res.render("support");
});

// form submit
router.post("/support", async (req, res) => {
  const { name, email, message } = req.body;

  await Support.create({ name, email, message });

  res.send("Message sent ✅");
});

module.exports = router;