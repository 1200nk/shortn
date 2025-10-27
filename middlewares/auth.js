const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken")
const { getUser, secretKey } = require("../service/auth");

// function checkForAuthentication(req,res,next){
//     const authorizationHeaderValue = req.headers["authorization"];
//     req.user = null;
//     if(!authorizationHeaderValue || !authorizationHeaderValue.startsWith("Bearer")) {
//         return next();
//     }
    
//     const token = authorizationHeaderValue.split("Bearer ")[1];
//     const user = getUser(token);
    
//     req.user = user;
//     return next();
// }
function checkForAuthentication(req, res, next) {
    req.user = null
    const token = req.cookies?.uid
    if (!token) return next()
    try {
        const user = jwt.verify(token, secretKey)
        req.user = user;
    } catch (error) {
        req.user = null;
    }
    next()
}


// roles can be ADMIN, NORMAL, etc.
function restrictTo(roles=[]) {
    return function(req,res,next){
        if(!req.user) return res.redirect("/login");
        if(!roles.includes(req.user.role)) return res.end("UnAuthorized !");

        return next();
    }
}


// async function restrictToLoggedinUserOnly(req,res,next) {
//     const userId = req.cookies?.uid

//     if(!userId) return res.redirect("/login");

//     const user = getUser(userId);

//     if(!user) return res.redirect("/login");

//     req.user = user;

//     next();
// }

module.exports = {
    // restrictToLoggedinUserOnly,
    restrictTo,
    checkForAuthentication,
}