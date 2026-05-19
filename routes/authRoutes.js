const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
} = require("../controllers/authController");

const auth = require("../middleware/authMiddleware");


// REGISTER ROUTE
router.post("/register", registerUser);

// LOGIN ROUTE
router.post("/login", loginUser);

// GET USERS ROUTE
router.get("/users", auth, getUsers);

module.exports = router;