const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// Quiz page
router.get("/quiz", async (req, res) => {
  try {
    const questions = await Question.find();
    res.render("quiz", { questions });
  } catch (err) {
    console.log(err);
    res.send("Error loading quiz");
  }
});

// Submit quiz
router.post("/submit", async (req, res) => {
  try {
    const questions = await Question.find();
    let score = 0;

    questions.forEach((q, index) => {
      if (req.body["q" + index] === q.correctAnswer) {
        score++;
      }
    });

    res.render("result", { score });
  } catch (err) {
    console.log(err);
    res.send("Error submitting quiz");
  }
});

module.exports = router;