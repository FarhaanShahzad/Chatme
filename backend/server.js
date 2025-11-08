const dotenv = require("dotenv");
const express = require("express");
const Data = require("./data");
const connectDB = require("./src/config/db");

dotenv.config(); 

connectDB()
const app = express();
const PORT = process.env.PORT || 5000; // ✅ changed from 5173 to 5000

app.get("/data/:id", (req, res) => {
  const singledata = Data.find((c) => c._id === req.params.id);
  res.send(singledata);
});

app.get("/data", (req, res) => {
  res.send(Data);
});

app.get("/", (req, res) => {
  res.send("App is running!");
});

app.listen(PORT, () => {
  console.log(`✅ Server started successfully on port ${PORT}`);
});
