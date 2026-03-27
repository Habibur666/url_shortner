const express = require("express")
const urlRoute = require("./routes/url.route.js")
const connectDb = require("./connect.js")
const Url = require("./models/url.model.js")

const app = express()

connectDb()
app.use(express.json())
app.use("/api/url", urlRoute)

app.get("/", (req,res)=>{
  res.send("Welcome to URL Shortener API")
})

app.get("/:shortId", async (req,res) =>{
  const shortId = req.params.shortId
  const url = await Url.findOneAndUpdate({
    shortId:shortId
  },{
    $push:{
      visitHistory:{timestamp:Date.now()}
    }
  })
  res.redirect(url.redirectUrl)
})

app.listen(5000, ()=>{
  console.log("Server is running on port 5000")
})