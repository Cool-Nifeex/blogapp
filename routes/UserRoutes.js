const express = require('express');
const router = express.Router();
const {
  // createUser,
  getUsers,
  getUserByName,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/UserController');


// User routes
//router.post("/", createUser);
router.get("/", getUsers);
router.get("/name", getUserByName); // expects /users/name?name=someName
router.get("/identity/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;