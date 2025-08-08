const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt")

const registerSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    isAdmin:{
        type:String,
        default:false
    }
})

registerSchema.methods.generateAuthToken = function () {
    console.log("generationtoken")
    console.log(process.env.SECRET_KEY)
    return jwt.sign(
        {
            useremail: this.email,
            isAdmin: this.isAdmin
        },
        process.env.SECRET_KEY,
        {
            expiresIn: "30d"
        }
    );
};

registerSchema.pre('save', async function (next) {
    try {
        if (!this.isModified('password')) {
            next();
        }
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        console.log(error)
    }
})

const Register = new mongoose.model("Register",registerSchema);
module.exports = Register;