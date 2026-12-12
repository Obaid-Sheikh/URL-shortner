const express = require("express");
const urlRoute = require("./routes/url")
const connectToMongo = require("./connect")
const URL = require("./models/url");

const app = express();
const PORT = 8001;

app.use(express.json());

connectToMongo("mongodb://127.0.0.1:27017/short-url").then(() => console.log("dbs connected"))

app.use("/url", urlRoute)

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry =  await URL.findOneAndUpdate({
    shortId
  },{
    $push: {
      visitHistory: { timestamp : Date.now() },
    }
  })
  res.redirect(entry.redirectUrl)
})

app.listen(PORT, () => console.log(`Server Started on ${PORT}`))