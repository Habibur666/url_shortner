const express = require('express');
const { handleGenerateNewShortUrl, handleGetShortIdAnalytics  } = require("../controllers/url.controller.js")
const router = express.Router();

router.post("/", handleGenerateNewShortUrl)

router.get("/analytics/:shortId", handleGetShortIdAnalytics)

module.exports = router