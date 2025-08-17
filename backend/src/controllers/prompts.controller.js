const userModel = require("../models/auth.model");
const promptModel = require("../models/prompt.model")

async function getPrompts(req, res){
    const { title, details,tags } = req.body;
    console.log(title, details);
    const prompt = await promptModel.create({
        title: title,
        content: details,
        user: req.user._id,

    })

            await userModel.findByIdAndUpdate(
            req.user._id,
            { $push: { prompt: prompt._id } }
        );
        res.status(201).json({
            message: "Prompt created successfully",
            prompt
        });

    
}

module.exports = {
    getPrompts
}