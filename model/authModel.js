const mongoose = require("mongoose");

const authSchema = new mongoose.Schema({
  password: { type: String, default: "123" },     // Default password
  email: { type: String, required: true, unique: true }, // Required & unique
  
}, {timestamps: true})  // Auto-set timestamp});

const Auth = mongoose.model("Auth", authSchema);

module.exports = Auth;