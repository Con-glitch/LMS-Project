const { MONGO_URI } = require("../config/keys");
const mongoose = require("mongoose");


const connectToDb = async()=>{
    try{
        await mongoose.connect(MONGO_URI)
        console.log("Connected to MongoDB");

    }catch(err){
        console.log('Connected to database unsuccessfully',err);
        process.exit(1)
    }
}

module.exports = connectToDb