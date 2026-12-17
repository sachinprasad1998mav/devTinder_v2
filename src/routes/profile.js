const express = require("express");
const profileRouter = express.Router();
const { userAuth } = require("../middlewares/auth.js");
const { UserModel } = require("../models/user.js");

profileRouter.get("/", userAuth, (req, res) => {
  res.status(200).json(req.user);
});

profileRouter.get("/view", userAuth, (req, res) => {
  res.status(200).json(req.user);
});

profileRouter.get("/api/users/:emailId", userAuth, async (req, res) => {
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

profileRouter.patch("/api/users/:userId", userAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    const allowedUpdates = [
      "fName",
      "lName",
      "emailId",
      "password",
      "gender",
      "age",
    ];
    const updates = Object.keys(req.body);
    const isValidUpdate = updates.every((update) =>
      allowedUpdates.includes(update)
    );

    if (!isValidUpdate) {
      return res.status(400).json({ message: "Invalid field update provided" });
    }

    // here we are creating user model instance and updating the user
    const user = await UserModel.findByIdAndUpdate(userId, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "Error updating user", error: err.message });
  }
});

profileRouter.delete("/api/users/:emailId", userAuth, async (req, res) => {
  try {
    const { emailId } = req.params;
    const deletedUser = await UserModel.findOneAndDelete({ emailId: emailId });
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting user", error: err.message });
  }
});

profileRouter.patch("/profile/edit", userAuth, async(req,res)=>{
  try{


  }catch(err){
    res
  }
})

module.exports = profileRouter
