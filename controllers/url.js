const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewUrl(req,res) {
    const body = req.body;
    if(!body.url) return res.status(400).json({msg: "URL is required !"});

    const shortID = nanoid(8);
    await URL.create({
        shortId: shortID,
        redirectUrl: body.url,
        visitHistory: [],
    });

    return res.render("home", {
        id: shortID
    })
    // return res.json({id: shortID});
};
async function handleGetUrl(req,res){
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({ shortId }, {
        $push:{
            visitHistory: {
                timestamp: Date.now()
            }
        }
    })

    res.redirect(entry.redirectUrl);
};
async function handleGetAnalytics(req,res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });

    return res.json({ totalClicks: result.visitHistory.length, analytics: result.visitHistory });
};

module.exports = {
    handleGenerateNewUrl,
    handleGetAnalytics,
    handleGetUrl,
};