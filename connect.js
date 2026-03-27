const mongoose = require("mongoose")

const connectDb = async() =>{
  try{
    mongoose.connect("mongodb://localhost:27017/urlShortner")
    .then(()=>{
      console.log("Connected to MongoDB")
    })
  } catch (error) {
    console.error("Error connecting to MongoDB:", error)
  }
}

module.exports = connectDb