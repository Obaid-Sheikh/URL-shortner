const shortid = require("shortid") ;
const URL = require("../models/url");

async function handleGenerateShortId( req , res ){
  const body = req.body
  if(!body.url) return res.status(400).json({ msg : "url needed !"})

  const shortId = shortid.generate();
  await URL.create({
    shortId : shortId,
    redirectUrl : body.url,
    visitHistory : [],
  })

  return res.json({
    id : shortId
  })
}

async function handleGetAnalytics(req , res) {
  const shortId = req.params.shortId 
  const result = await URL.findOne( {shortId} )
  return res.json({ 
    totalClicks : result.visitHistory.length ,
    analytics : result.visitHistory
   })
  
}

module.exports = {
  handleGenerateShortId,
  handleGetAnalytics
};