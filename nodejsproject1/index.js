const express = require('express');// bringing down express to be user as a middle web.
const mongoose = require("mongoose");//mongoose is used to interact with mongoose database atlas.
const dotenv = require("dotenv");//dotenv is used hied database url from public space

dotenv.config()
const app = express()//it use to invoke express
const port = 5000//url port

app.use(express.json());//setting up a global middle web.


const {createUser, getUsers, getUserByName, getUserById,
   updateUser, updateUserById, deleteUser, deleteUserById
  } = require("./Controllers/UserController");//importing user controller


const userRouter = require("./routes/UserRoutes");
app.use("api/v2/users/",userRouter);
  //User model.
const  User =require("./Model/UserModel");

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("connect to MongoDB")// connecting to database.
}).catch((err)=>{
  console.error("Error connecting to MongoDB: ",err)
});


app.get("/posts", (req, res) => {
  res.send("Hello!");
});
//App.path handler
app.post("/users", createUser);
app.get("/users", getUsers);
app.get("/users/:name", getUserByName);
app.get("/users/id/:id", getUserById);
app.put("/users/:name", updateUser);
app.put("/users/id/:id", updateUserById);
app.delete("/users/:name", deleteUser);
app.delete("/users/identity/:id", deleteUserById);


app.listen(port, () => {
  console.log(`we are running
     on port ${port}`);
})


//app.METHOD(path, handler) is used to define a route in Express.js.
app.post("/users", createUser);
app.get("/users", getUsers);
app.get("/users/:name", getUserByName);
app.get("/users/identity/:id", getUserById);
app.put("/users/:id", updateUser);
app.delete("/users/:id", deleteUser);
//app.listen(port, callback) is used to start the server and listen on a specified port.
//app.use(middleware) is used to apply middleware functions to the app.
//app.get(path, handler) is used to define a GET route.
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`); 