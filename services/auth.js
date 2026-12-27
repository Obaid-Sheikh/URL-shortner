const sessionIdToUserMap = new Map();
const secret = "obee123 "

function setUser(id, user) {
  return jwt.sign( {
    _id : user._id,
    email : user.email
  } , secret)

  sessionIdToUserMap.set(id, user);
}

function getUser(token) {
  if(!token) return null
  
  try {
      return jwt.verify(token , secret)

  } catch (error) {
    return null 
  }
}

module.exports = {
  setUser,
  getUser,
};
