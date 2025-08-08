require('dotenv').config();
const express = require("express");
const app = express();
const router = require("./router/router");
const ConnectDb = require("./database/Db");
const cors = require("cors");



const port = 5000;
app.use(cors());
app.use(express.json());
app.use("/admin", router);



ConnectDb().then(() => {
    app.listen(port, () => {
        console.log("server is ranning port 5000");
    })
});