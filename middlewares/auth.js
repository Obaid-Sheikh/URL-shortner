const { getUser } = require("../services/auth")

async function restrictToUserLoginsOnly(req , res ,next) {
  const userUid = req.cookies?.uid 

  if(!userUid) return res.redirect("/login")
  
  const user = getUser(userUid);

  if(!user) return res.redirect("/signup")
  
  req.user = user ;
  next()
}