const mongoose = require("mongoose");
//id
//title
//userid
//content
//image
//video


const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    userid: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true }

}, {timestamps: true})  // Auto-set timestamp;

const Post = mongoose.model("post", postSchema);

module.exports = Post;