const mongoose = require("mongoose");


// const url = "mongodb+srv://rashedalidesigner:Rashed56&gh@cluster0.acye2f9.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0";

const ConnectDb = async() =>{
    try{
        await mongoose.connect(process.env.MOONGO_URL);
        console.log("Database is connect");
    }catch(error){
        console.log(error);
    }
}

module.exports = ConnectDb;