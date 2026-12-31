const bcrypt = require("bcryptjs");
const User = require("../models/user");

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Sab fields bharo" });
    }
    if (String(password).length < 8) {
      return res.status(400).json({ message: "Password 8 characters ka ho" });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(String(password), 10),
      role: role === "provider" ? "provider" : "customer",
    });

    res.status(201).json({
      message: "Account ban gaya",
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email pehle se registered hai" });
    }
    console.log(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { register };