const userModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs")

async function registerUser(req, res){

    const { username, email, password } = req.body;

    if( !username || !email || !password ){
        return res.status(400).json({
            message: "Unable to register"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username, email, password:hashedPassword
    })

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message: "User registered success"
    })
}

async function loginUser(req, res){

    const {email, password } = req.body;

    if( !email || !password ){
        return res.status(400).json({
            message:"Bad Request"
        })
    }
    const user = await userModel.findOne({
        email,
    })

    if( !user ){
        return res.status(401).json({
            message: "Unauthorised"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if( !isPasswordValid ){
        return res.status(401).json({
            message: "Password incorerct"
        })
    }

    const token = jwt.sign({id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token);

    return res.status(200).json({
        message: "User success loggedIn"
    })
}
module.exports = {
    registerUser, loginUser
}