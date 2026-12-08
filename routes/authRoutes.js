const express = require("express");
const { getSignup, postSignup, getLogin, postLogin, logout } = require("../controllers/authController");
const router = express.Router();

router.get("/signup", getSignup);
router.post("/signup", postSignup);

router.get("/login", getLogin);
router.post("/login", postLogin);

router.get("/logout", logout);

module.exports = router;
