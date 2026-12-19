const express = require("express");
const urlRoute = require("./routes/url")
const connectToMongo = require("./connect")
const staticRoute =  require("./routes/staticRouter")
const URL = require("./models/url");
const path = require("path")

const app = express();
const PORT = 8001;

app.use(express.json());

app.use(express.urlencoded({ extended : false }))

connectToMongo("mongodb://127.0.0.1:27017/short-url").then(() => console.log("dbs connected"))

app.set("view engine" ,"ejs");
app.set("views" ,path.resolve("./views"))

app.use("/url", urlRoute)

app.use("/" , staticRoute)

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
    { new: true }
  );

  if (!entry) {
    return res.status(404).json({ msg: "short URL not found" });
  }

  return res.redirect(entry.redirectUrl);
})


app.listen(PORT, () => console.log(`Server Started on ${PORT}`))
