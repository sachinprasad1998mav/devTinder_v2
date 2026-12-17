const validator = require("validator");

const validateSignUpData = (req) => {
  const { fName, lName, emailId, password } = req.body;
  if (!fName || !lName) {
    throw new Error("Valid name is required");
  } else if (
    fName.length < 3 ||
    lName.length < 3 ||
    fName.length > 30 ||
    lName.length > 30
  ) {
    throw new Error(
      "Name should be at least 3 characters long and not more than 30 characters",
    );
  } else if (!validator.isEmail(emailId)) {
    throw new Error("Valid email is required");
  } else if (
    !validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    throw new Error(
      "Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character",
    );
  }
};

const ALLOWED_PROFILE_UPDATES = [
  "fName",
  "lName",
  "gender",
  "age",
  "photoUrl",
  "about",
  "skills",
];

const validateEditProfileData = (req) => {
  const updates = Object.keys(req.body);
  if (updates.length === 0) {
    return false;
  }
  return updates.every((field) => ALLOWED_PROFILE_UPDATES.includes(field));
};

module.exports = {
  validateSignUpData,
  validateEditProfileData,
};
