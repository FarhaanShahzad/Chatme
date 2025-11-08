const mongoose = require("mongoose");
require("dotenv").config(); // make sure you load your .env file

const mongo_url = process.env.MONGO_CONN;

mongoose.connect(mongo_url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
  console.log("❌ MongoDB Connection Error:", err);
});
