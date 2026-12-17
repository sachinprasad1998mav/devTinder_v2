const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/jwt.js");
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    fName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      minlength: [2, "First name must be at least 2 characters"],
      maxlength: [50, "First name must be at most 50 characters"],
    },
    lName: {
      type: String,
      trim: true,
      minlength: [1, "Last name must be at least 1 character"],
      maxlength: [50, "Last name must be at most 50 characters"],
    },
    emailId: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, "Email is too long"],
      validate: {
        validator: (value) => validator.isEmail(value),
        message: "Please provide a valid email address",
      },
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      validate: {
        validator: (value) => validator.isStrongPassword(value),
        message:
          "Password must be at least 8 characters and include uppercase, lowercase, number and special character",
      },
    },
    gender: {
      type: String,
      required: [true, "Gender is required"],
      lowercase: true,
      trim: true,
      enum: {
        values: ["male", "female", "other"],
        message:
          "{VALUE} is not a valid gender. Must be 'male', 'female', or 'other'.",
      },
    },
    age: {
      type: Number,
      min: [18, "You must be at least 18 years old"],
      max: [100, "Age must be at most 100"],
      validate: {
        validator: Number.isInteger,
        message: "Age must be a whole number",
      },
    },
    photoUrl: {
      type: String,
      trim: true,
      default:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
      validate: {
        validator: (value) =>
          validator.isURL(value, {
            protocols: ["http", "https"],
            require_protocol: true,
          }),
        message: "Please provide a valid photo URL",
      },
    },
    about: {
      type: String,
      trim: true,
      maxlength: [500, "About must be at most 500 characters"],
      default: "Hey there! I am using this app.",
    },
    skills: {
      type: [
        {
          type: String,
          trim: true,
          minlength: [1, "Skill cannot be empty"],
          maxlength: [30, "Each skill must be at most 30 characters"],
        },
      ],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: "You can add at most 10 skills",
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  },
);

/**
 * Generates a signed JWT for this user instance.
 */
userSchema.methods.getJWTToken = function () {
  return jwt.sign({ _id: this._id }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

/**
 * Compares a plaintext password against the user's stored bcrypt hash.
 */
userSchema.methods.validatePassword = async function (passwordInputByUser) {
  return bcrypt.compare(passwordInputByUser, this.password);
};

const UserModel = mongoose.model("User", userSchema);

module.exports = { UserModel };
