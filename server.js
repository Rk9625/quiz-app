require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static
app.use(express.static("public"));

// Routes
const authRoutes = require("./routes/auth");
const quizRoutes = require("./routes/quiz");   // ✅ added

app.use("/", authRoutes);
app.use("/", quizRoutes);                      // ✅ added

// Pages
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/signup", (req, res) => {
  res.render("signup");
});

app.get("/forgot-password", (req, res) => {
  res.render("forgot-password");
});

app.get("/reset-password/:token", (req, res) => {
  res.render("reset-password");
});

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/quizapp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});