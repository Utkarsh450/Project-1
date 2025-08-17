const mongoose = require("mongoose")

const connectToDB = ()=>{

    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected to db");
        
    }).catch(()=>{
        console.log("Error Connecting db");
        
    })
}

module.exports = connectToDB;