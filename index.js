const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = express();
const port = 3000;

// Load .env variables
dotenv.config();

// Middleware to parse JSON bodies
app.use(express.json());

const userRouter = require('./routes/UserRoutes');
app.use("/api/v1/users", userRouter);
// const User = require("./model/UserModel");
const AuthRouter = require('./routes/AuthRoutes');
app.use("/api/v1/auth", AuthRouter);

const PostRouter = require('./routes/PostRoutes');
app.use("/api/v1/posts", PostRouter);

       
// http://localhost:3000/api/v1/auth/signin route for signin

// http://localhost:3000/api/v1/users/identity/:id route for single user

// Connect to MongoDB (FIXED: Added missing connection string from .env)
mongoose.connect(process.env.MONGO_URL) // Ensure you have MONGODB_URI in .env
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

// // Test route
// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });

// // User routes
// app.post("/users", createUser);
// app.get("/users", getUsers);
// app.get("/users/name", getUserByName); // expects /users/name?name=someName
// app.get("/users/identity/:id", getUserById);
// app.put("/users/:id", updateUser);
// app.delete("/users/:id", deleteUser);
// // app.post('/users/signup', signup);

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});