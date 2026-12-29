const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateShortId(req, res) {
  const body = req.body || {};
  if (typeof body.url !== "string" || !body.url.trim()) {
    return res.status(400).json({ msg: "url needed !" });
  }

  const redirectUrl = body.url.trim();
  let parsedUrl;
  try {
    parsedUrl = new globalThis.URL(redirectUrl);
  } catch {
    return res.status(400).json({ msg: "url must be a valid absolute URL" });
  }
  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return res.status(400).json({ msg: "url must use http or https" });
  }

  const shortId = shortid.generate();
  await URL.create({
    shortId: shortId,
    redirectUrl,
    visitHistory: [],
    createdby : req.user._id,
  });
  return res.redirect(`/?id=${shortId}`);
}


// analytics part
async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  if (!result) return res.status(404).json({ msg: "short URL not found" });
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateShortId,
  handleGetAnalytics,
};
