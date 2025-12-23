//import mongoose
const mongoose = require('mongoose')

const pageSchema = new mongoose.Schema({
    uploadImg:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    userEmail:{
        type:String,
        required:true
    }
})

const pages = mongoose.model("pages",pageSchema)
module.exports = pages