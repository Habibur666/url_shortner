const mongoose = require("mongoose")
const Schema = mongoose.Schema

const urlSchema = new Schema({
  shortId:{
    type:String,
    unique:true,
    required:true
  },
  redirectUrl:{
    type:String,
    required:true
  },
  visitHistory:[{timestamp: { type: Number}}]
},{timestamps:true}
)

const Url = mongoose.model("Url", urlSchema);

module.exports = Url