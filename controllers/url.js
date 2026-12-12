const shortid = require("shortid") ;


async function handleGenerateShortId( req , res ){
  const body = req.body
  if(!body.url) return res.status(400).json({ msg : "url needed "})

  const shortId = shortid();
  await URL.create({
    shortId : shortId,
    redirectURL : body.url,
    visitHistory : [],
  })

  return res.json({
    id : shortId
  })
}

module.exports = {
  handleGenerateShortId,
};