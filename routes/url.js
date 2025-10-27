const express = require("express");
const router = express.Router();
const {
    handleGenerateNewUrl,
    handleGetAnalytics,
    handleGetUrl,
} = require("../controllers/url");

router.post("/", handleGenerateNewUrl);

router.get("/:shortId", handleGetUrl);

router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;