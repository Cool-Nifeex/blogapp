const express = require('express');
const router = express.Router();
// const {createUser,getUsers,getUserByName,getUserById,updateUser,deleteUser,} 
const {signup, signin, getAll} = require('../controllers/AuthController');
router.post("/signup", signup);
router.post("/signin", signin);
router.get("/", getAll );

module.exports = router;