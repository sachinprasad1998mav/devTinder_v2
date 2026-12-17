const express = require("express");
const cookieParser = require("cookie-parser");
const { connectDB } = require("./config/database.js");
const profileRouter = require("./routes/profile.js");
const authRouter = require("./routes/auth.js");
const userRouter = require("./routes/users.js");
const requestRouter = require("./routes/request.js");

const app = express();
app.use(express.json());
app.use(cookieParser())
app.use("/api/auth", authRouter);
app.use("/api/profile", profileRouter);
app.use("/api/users", userRouter);
app.use("/api/request", requestRouter);



connectDB()
  .then(() => {
    console.log("Database connected");
    app.listen(7777, () => console.log("Server live in port 7777"));
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });
