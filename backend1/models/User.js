const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  photo: {
    type: String,
    default:
      "https://www.bing.com/th/id/OIP.hfF9W17CHoBL-nukZBRptwHaF9?w=214&h=211&c=8&rs=1&qlt=90&o=6&cb=ucfimg1&dpr=1.3&pid=3.1&rm=2&ucfimg=1"
  },
});

const User = mongoose.model("User", userSchema);

module.exports = User;
