<<<<<<< HEAD
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minlength: [3, "Name should be minimum 3 characters"]
    },

    email:{
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    password:{
        type: String,
        required:true,
        minlength: 8
    },
    
    age:{
        type: Number,
        min: 8,
        required: true
    },
})

=======
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    age: Number
})

>>>>>>> e6dafb9f88d4979efe8624d86e3c7119fd23e4d8
module.exports=mongoose.model("User",userSchema); 