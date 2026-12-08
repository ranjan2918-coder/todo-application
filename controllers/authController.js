const User = require("../models/User");

exports.getSignup = (req, res) => {
  res.render("signup", { error: null });
};

exports.postSignup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log("Signup failed: user already exists ->", email);
      return res.render("signup", { error: "User already exists" });
    }

    const user = await User.create({ name, email, password });
    console.log("✅ New user created:", user);

    req.session.user = user;
    res.redirect("/todos");
  } catch (err) {
    console.error("❌ Error creating user:", err); // <-- full error logged
    res.render("signup", { error: "Error creating user" });
  }
};


exports.getLogin = (req, res) => {
  res.render("login", { error: null });
};

exports.postLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.render("login", { error: "Invalid credentials" });
    }
    req.session.user = user;
    res.redirect("/todos");
  } catch (err) {
    res.render("login", { error: "Error logging in" });
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};
