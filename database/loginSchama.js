const mongoose = require("mongoose");

const LoginSchama = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const Login = new mongoose.model("Login",LoginSchama);

module.exports = Login;