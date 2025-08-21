const bcrypt =  require("bcryptjs");
const jwt = require("jsonwebtoken");
// const dotenv = require('dotenv')
// dotenv.config();
const Auth = require("../model/authModel");
const User = require("../model/UserModel");
const signup = async (req, res) => {
    // Assuming 'Auth' model and bcrypt for password hashing are available
    const { email, password, name, age } = req.body;
    if (!email || !password || !name) {
        return res.status(400).json({ message: "Fill in the details" });
    }

    const inemail = await Auth.findOne({ email });
    if (inemail) {
        return res.status(400).json({ message: "email already in use" });
    }
    
    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = new User({
        age,
        name  
    });

    try {
        await user.save();
        let userid = user._id
        const auth_data = new Auth({
            email,
            password: hashedPassword,
            userid,
        })
        await auth_data.save();
        return res.status(200).json({ message: "Sign up successful" });
    } catch (err) {
        return res.status(500).json({ message: "Error signing up", error: err.message });
    }
};

const signin = async (req, res) => {
    // Assuming 'Auth' model and jwt for token generation are available
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Fill in all fields" });
    }
    
    const user = await Auth.findOne({ email });
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid password" });
    }    const token = jwt.sign({ id: user._id },process.env.JWT_SECRET, {expiresIn: "1h"}); // Replace 'secret' with a real secret
    // res.status(200).json({ token });


    res.cookie('access_token', token, { // Set the token in a cookie
        httpOnly: true, // Make the cookie accessible only by the web server
        // sameSite: 'None', //  Allow cross-site cookies (for development, be cautious in production)
        // secure: true,   //  Ensure the cookie is only sent over HTTPS (for production)
        path: '/',       //  Set the cookie path to be accessible across the entire site
        expires: new Date(Date.now() + 60 + 60 + 1000)//1 hour expiration
    })
    return res.status(401).json({ message: "sign in successfully" });
};


const getAll = async (req, res) => {
  try {
    const getAll = await getAll.find(email, password); 
    res.status(200).json(getAll); s
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


module.exports = {signup, signin, getAll};
