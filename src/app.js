const express = require("express");

const app = express();
app.use(express.json())

app.get("/", (req, res, next)=>{
    console.log("RH1");
    next();
}, (req,res)=>{
    res.send("RH2")
})

app.listen(7777, ()=> console.log("Server live in port 7777"))
