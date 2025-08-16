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