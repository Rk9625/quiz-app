const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// Admin dashboard
router.get("/admin", async (req, res) => {
  const questions = await Question.find();
  res.render("admin");
});

// Add question
router.post("/admin/add", async (req, res) => {
  const { subject, question, o1, o2, o3, o4, answer } = req.body;

  await Question.create({
    subject,
    question,
    options: [o1, o2, o3, o4],
    correctAnswer: answer
  });

  res.redirect("/admin");
});

// Delete question
router.get("/admin/delete/:id", async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.redirect("/admin");
});

module.exports = router;