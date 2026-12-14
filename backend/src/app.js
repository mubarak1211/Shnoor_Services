const express = require("express");
const app=express();
const cors = require("cors");
const Port=5050;
require("dotenv").config();

app.use(cors());
app.use(express.json())

const authRoutes = require("./routes/authRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");


app.get("/home",(req,res)=>{
    res.json({
        message:"working fine"
    })
})

app.use("/auth",authRoutes);




app.use(errorMiddleware);
app.listen(Port,()=>{
    console.log(`app is listening....${Port}`)
})

