const Register = require("../database/registerSchama");
const Login = require("../database/loginSchama");
const Product = require("../database/product");
const Order = require("../database/OrderSchema");


const home = (req, res)=>{
    res.status(200).json({ message: "this is home page" });
}

const product = async(req, res)=>{
    const productdata = await Product.find();
    res.status(200).json(productdata);
}

const user = async(req, res)=>{
    const user = await Register.find();
    res.status(200).json(user);
}

const register = async(req, res)=>{
    console.log(req.body);
    const {name,email,address,phone,password} = req.body;

    const emailExit = await Register.findOne({email});
    if(emailExit){
        return res.status(403).json("email alreday exit")
    }
    const user = await Register.create({name,email,address,phone,password});
    console.log(user)
    if(user){
        return res.status(201).send({
                msg: "User created successfully",
                token: user.generateAuthToken()
            })
    }
    
    
}

const postorder = async(req,res)=>{
    console.log("this is order")
    const {ordercode,name,address,date,phone,email,total,paymentmethod,orderdetile} = req.body;
    const orderpost = await Order.create({ordercode,name,address,date,phone,email,total,paymentmethod,orderdetile});
    if(orderpost){
        res.status(200).json("Order Sucessfull")
    }
}

const showorder = async(req,res)=>{
    const orderdata = await Order.find();
    res.status(200).json(orderdata);
}

const login = async(req, res)=>{
    const {name,email,password} = req.body;
    const emailExit = await Login.findOne({email});
    if(emailExit){
        console.log("login succfull")
    }
}

module.exports = {home,user,register,product,user,postorder,showorder};