const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  fName: {
    type: String,
    required: true,
  },
  lName: {
    type: String,
  },
  emailId: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
});

const UserModel = mongoose.model("User", userSchema);

module.exports = { UserModel };
