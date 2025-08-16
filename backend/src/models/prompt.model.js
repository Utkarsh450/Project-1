const mongoose = require("mongoose");

const promptSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    // One prompt belongs to one user
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, {
    timestamps: true
});

const Prompt = mongoose.model("Prompt", promptSchema);
module.exports = Prompt;
