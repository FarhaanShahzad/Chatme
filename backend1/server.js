const express = require('express')

const app= express()
const bodyParser = require("body-parser")
const cors = require("cors")
const AuthRouter = require("./routes/AuthRouter")


require("dotenv").config();
require("./models/db");


const PORT = process.env.PORT || 8080

app.get("/get",(req,res)=>{
    res.send("getting the data oh fuck ")

});

app.use(bodyParser.json());
app.use(cors())
app.use("/auth",AuthRouter);

app.listen(PORT,()=>{
    console.log("server is running at port 8080")
})