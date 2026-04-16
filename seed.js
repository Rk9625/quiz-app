const mongoose = require("mongoose");
const Question = require("./models/Question");

mongoose.connect("mongodb://127.0.0.1:27017/quizapp");

const questions = [
  {
    subject: "Chemistry",
    question: "What is the chemical formula for water?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    correctAnswer: "H2O"
  },
  {
    subject: "Physics",
    question: "SI unit of force?",
    options: ["Newton", "Joule", "Watt", "Pascal"],
    correctAnswer: "Newton"
  },
  {
    subject: "Biology",
    question: "Basic unit of life?",
    options: ["Cell", "Atom", "Molecule", "Tissue"],
    correctAnswer: "Cell"
  }
];

Question.insertMany(questions).then(() => {
  console.log("Questions Added ✅");
  process.exit();
});