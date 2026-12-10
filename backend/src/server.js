const express = require("express");
const app=express();
const cors = require("cors");
const Port=5050;
require("dotenv").config();

app.use(cors());
app.use(express.json())





app.listen(Port,()=>{
    console.log(`app is listening....${Port}`)
})

