const userModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");

async function authUser(req, res, next){
    const token = req.cookies.token;
    if( !token ){
        return res.status(401).json({
            message:"Unauthorised"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if( !decoded ){
            return res.status(400).json({
                message:"Bad request"
            })
        }

        const user = await userModel.findById(decoded.id);
        req.user = user;
        next();
    }catch(err){
        next(new Error("Error Connecting User"));
    }
}

module.exports = {
    authUser
}