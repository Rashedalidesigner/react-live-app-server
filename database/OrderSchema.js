const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    ordercode:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    date:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    total:{
        type:String,
        required:true
    },
    paymentmethod:{
        type:String,
        required:true
    },
    orderdetile:{
        type:Array,
        required:true
    }
})

const Order = new mongoose.model("Order",orderSchema);

module.exports = Order;