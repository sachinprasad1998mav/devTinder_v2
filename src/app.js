const express = require("express");
const bcrypt = require("bcrypt")
const { connectDB } = require("./config/database.js");
const { UserModel } = require("./models/user.js");
const { validateSignUpData } = require("./utils/validation.js");

const app = express();
app.use(express.json());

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

app.post("/api/signup", async (req, res) => {
  try {
    // validate the request body
    validateSignUpData(req);

    // encrypt the password
    const { fName, lName, emailId, password, gender, age } = req.body;
    const hashedPassword = bcrypt.hash(password, 10);

    //store to database
    const newUser = new UserModel({
      fName,
      lName,
      emailId,
      hashedPassword,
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

app.post("/api/login", async (req, res)=>{
    try{
        const {emailId, password} = req.body;
        const user = await User.find({emailId: emailId});
        if(!user){
            throw new Error("Invalid credentials")
        }
        const isPasswordValid = bcrypt.compare(password, user.password);
        if(isPasswordValid){
            res.send("Login successful!");
        } else{
            throw new Error("Invalid credentials")
        }

    } catch(err){
        res.status(400).send(`Error: ${err}`);
    }
})

app.patch("/api/users/:userId", async (req, res) => {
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
