const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, default: "Anonymous" },   // Added correct structure for default
  // // age: { type: Number },                          // Optional number
  // password: { type: String, default: "123" },     // Default password
  // email: { type: String, required: true, unique: true }, // Required & unique
}, {timestamps: true})  // Auto-set timestamp;

const User = mongoose.model("user", userSchema);

module.exports = User;