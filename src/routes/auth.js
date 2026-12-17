const express = require("express");
const bcrypt = require("bcrypt");
const { UserModel } = require("../models/user.js");
const { validateSignUpData } = require("../utils/validation.js");
const { getCookieOptions } = require("../config/jwt.js");

const authRouter = express.Router();

const attachAuthCookie = (res, user) => {
  const token = user.getJWTToken();
  res.cookie("authToken", token, getCookieOptions());
};

authRouter.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);

    const { fName, lName, emailId, password, gender, age } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({
      fName,
      lName,
      emailId,
      password: hashedPassword,
      gender,
      age,
    });
    const savedUser = await newUser.save();

    attachAuthCookie(res, savedUser);
    res
      .status(201)
      .json({ message: "User created successfully", data: savedUser });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error creating user", error: err.message });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!emailId || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await UserModel.findOne({ emailId });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await user.validatePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    attachAuthCookie(res, user);
    res.status(200).json({ message: "Login successful!", data: user });
  } catch (err) {
    res.status(400).json({ message: "Login error", error: err.message });
  }
});

authRouter.post("/logout", (req, res) => {
  const { maxAge, ...clearOptions } = getCookieOptions();
  res.clearCookie("authToken", clearOptions);
  res.status(200).json({ message: "Logout successful!" });
});

module.exports = authRouter;
