const User = require("../models/user");
const { setUser } = require("../services/auth")

async function handleUserSignup(req, res) {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({
      name,
      email,
      password,
    });

    const token = setUser(user);
    res.cookie("token" , token)

    return res.redirect("/");
  } catch(err) {
    console.log("Signup Failed:" , err.message);
    return res.status(400).send("Signup failed. Check your details.");
  }
}

// async function handleUserLogin(req, res) {
//     const {  email, password } = req.body;
//     const user = await User.findOne({ email ,password })
//     if(!user) return res.render("login" , {
//       error : "invalid Email and password ",
//     })
//     const token = setUser( user )
//     res.cookie("uid" , token)
    
//     return res.redirect("/")
// }

async function handleUserLogin(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) {
    return res.status(401).render("login", {
      error: "Invalid email or password"
    });
  }

  const token = setUser(user);
  res.cookie("token", token);
  return res.redirect("/");
}
 


module.exports = {
  handleUserSignup,
  handleUserLogin
};
