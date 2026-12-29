const { getUser } = require("../services/auth")

async function restrictToUserLoginsOnly(req , res ,next) {
  const userUid = req.headers["Authorization"]

  if(!userUid) return res.redirect("/login");
  
  const token = userUid.split("Bearer ")[1]  
  const user = await getUser(token);

  if(!user) return res.redirect("/signup")
  
  req.user = user ;
  next()
}

async function checkAuth(req , res ,next) {
  // const userUid = req.cookies?.uid 
  const userUid = req.headers["authorization"]
  const token = userUid.split("Bearer ")[1]  

  const user = await getUser(token);
  
  req.user = user ;
  next()
}

module.exports ={
  restrictToUserLoginsOnly,
  checkAuth
}