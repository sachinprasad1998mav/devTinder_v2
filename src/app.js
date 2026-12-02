const express = require("express");
const { connectDB } = require("./config/database.js");
const { UserModel } = require("./models/user.js");

const app = express();
app.use(express.json());

app.post("/api/signup", async (req, res) => {
  try {
    const { fName, lName, emailId, password, gender, age } = req.body;
    const newUser = new UserModel({
      fName,
      lName,
      emailId,
      password,
      gender,
      age,
    });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error creating user", error: err.message });
  }
});

app.get("/api/users/:emailId", async (req, res) => {
  try {
    const { emailId } = req.params;
    const user = await UserModel.findOne({ emailId: emailId });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error searching user", error: err.message });
  }
});

app.get("/api/users/", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).json(users);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error searching user", error: err.message });
  }
});

app.patch("/api/users/:emailId", async (req, res) => {
  try {
    const { emailId } = req.params;
    const updatedUser = await UserModel.findOneAndUpdate(
      { emailId: emailId },
      req.body,
      { new: true },
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(updatedUser);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error updating user", error: err.message });
  }
});

app.delete("/api/users/:emailId", async (req, res) => {
  try {
    const { emailId } = req.params;
    const deletedUser = await UserModel.findOneAndDelete({ emailId: emailId });
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error deleting user", error: err.message });
  }
});

connectDB()
  .then(() => {
    console.log("Database connected");
    app.listen(7777, () => console.log("Server live in port 7777"));
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });
