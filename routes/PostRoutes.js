const express = require('express');
const router = express.Router();
const  verifyToken = require("../Middlewares/validateuser");
const { createPost } = require("../controllers/PostController");

router.post("/posts",verifyToken, createPost)

module.exports = router;