const {nanoid} = require("nanoid");
const Url = require("../models/url.model.js")

const handleGenerateNewShortUrl = async (req,res) =>{

  const body = req.body
  if(!body.url){
    return res.status(400).json({message:"Url is required"})
  }
  const shortId = nanoid(8)

  await Url.create({
    shortId:shortId,
    redirectUrl:body.url,
    visitHistory:[]
  })

  return res.json({id:shortId})
}

const handleGetShortIdAnalytics = async (req,res) =>{
  const shortId = req.params.shortId
  const url = await Url.findOne({shortId:shortId})
  res.json({totalClicks: url.visitHistory.length, analytics:url.visitHistory})
}

module.exports = {
  handleGenerateNewShortUrl,
  handleGetShortIdAnalytics
}