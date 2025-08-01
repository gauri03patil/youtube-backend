const mongoose = require("mongoose");
const { db } = require("../Connection/conn");

const commentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user', 
        required: true
    },
    video: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'video', 
        required: true
    },
    message: { 
        type: String, 
        required: true
    }
},{timestamps:true})

module.exports = db.model('comment',commentSchema);