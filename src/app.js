const express = require("express");

const app = express();
app.use(express.json())

app.use("/user", (req, res)=>{
    console.log(`req.params: ${req.params.userid}`)
    console.log(`req.query: ${JSON.stringify(req.query)}`)
    console.log(`req.body: ${JSON.stringify(req.body)}`)
    res.send("User route with params")
} )

app.listen(7777, ()=> console.log("Server live in port 7777"))
