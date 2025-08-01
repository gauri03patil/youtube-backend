const mongoose = require("mongoose");
const { db } = require("../Connection/conn");


const userSchema = new mongoose.Schema({
    channelName:{
        type:String,
        required:true,
    },
    userName:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    about:{
        type:String,
        required:true,
    },
    profilePic:{
        type:String,
        required:true,
    }
},{timestamps:true})

module.exports = db.model('user',userSchema);
