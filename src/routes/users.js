const express = require("express");
const { userAuth } = require("../middlewares/auth.js");
const { UserModel } = require("../models/user.js");

const userRouter = express.Router();

userRouter.patch("/api/users/:userId", userAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    const allowedUpdates = [
      "fName",
      "lName",
      "password",
      "gender",
      "age",
      "photoUrl",
      "about",
      "skills",
    ];
    const updates = Object.keys(req.body);
    const isValidOperation = updates.every((update) =>
      allowedUpdates.includes(update),
    );

    if (!isValidOperation) {
      return res.status(400).json({ message: "Invalid updates" });
    }
    const updatedUser = await UserModel.findByIdAndUpdate(userId, req.body, {
      new: true,
      runValidators: true,
    });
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

userRouter.delete("/api/users/:emailId", userAuth, async (req, res) => {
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

module.exports = userRouter;
