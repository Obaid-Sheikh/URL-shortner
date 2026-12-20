const express = require("express");
const connectToMongo = require("./connect")
const URL = require("./models/url");
const path = require("path")
const cookieParser = require("cookie-parser")
const { restrictToUserLoginsOnly , checkAuth } = require("./middlewares/auth")

const urlRoute = require("./routes/url")
const staticRoute =  require("./routes/staticRouter")
const userRoute = require("./routes/user")

const app = express();
const PORT = 8001;


// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended : false }))
app.use(cookieParser())

connectToMongo("mongodb://127.0.0.1:27017/short-url").then(() => console.log("dbs connected"))


// views 
app.set("view engine" ,"ejs");
app.set("views" ,path.resolve("./views"))


// routes -->
app.use("/url", restrictToUserLoginsOnly ,urlRoute)
app.use("/user" , userRoute)
app.use("/" , checkAuth , staticRoute)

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
