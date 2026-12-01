const express = require("express");

const app = express();

app.use("/test", (req, res)=> res.send("test route"))
app.use("/home", (req, res)=> res.send("home route"))
app.use("/app", (req, res)=> res.send("app route"))

app.listen(7777, ()=> console.log("Server live in port 7777"))
