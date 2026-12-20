const User = require("../models/user");
const { v4 :uuidv4 } = require("uuid")
const { setUser } = require("../services/auth")

async function handleUserSignup(req, res) {
  try {
    const { name, email, password } = req.body;
    await User.create({
      name,
      email,
      password,
    });

    return res.redirect("/");
  } catch(err) {
    console.log("Signup Failed:" , err.message);
    return res.status(400).send("Signup failed. Check your details.");
  }
}

async function handleUserLogin(req, res) {
    const {  email, password } = req.body;
    const user = await User.findOne({ email ,password })
    if(!user) return res.render("login" , {
      error : "invalid Email and password ",
    })

    const sessionId = uuidv4()
    setUser( sessionId , user )
    res.cookie("uid" , sessionId)
    
    return res.redirect("/")
}



module.exports = {
  handleUserSignup,
  handleUserLogin
};
