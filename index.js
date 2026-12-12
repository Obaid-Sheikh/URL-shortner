const express = require("express");
const urlRoute = require("./routes/url")
const connectToMongo = require("./connect")

const app = express();
const PORT = 8001;

connectToMongo("mongodb://127.0.0.1:27017/short-url").then(()=>console.log("dbs connected"))

app.use("/url", urlRoute)

app.listen(PORT ,()=> console.log(`Server Started on ${PORT}`))