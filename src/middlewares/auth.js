const jwt = require("jsonwebtoken");
const { UserModel } = require("../models/user.js");
const { JWT_SECRET } = require("../config/jwt.js");

const userAuth = async (req, res, next) => {
  try {
    const { authToken } = req.cookies;
    if (!authToken) {
      return res.status(401).json({ message: "No token provided" });
    }
    const decodedToken = jwt.verify(authToken, JWT_SECRET);
    const { _id } = decodedToken;
    const user = await UserModel.findById(_id);
    if (!user) {
      return res.status(401).json({ message: "Invalid token" });
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { userAuth };
