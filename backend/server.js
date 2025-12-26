const express=require("express");
const mongoose=require("mongoose");
const User=require("./src/models/user");


const app=express();

app.use(express.json())

app.get("/",(req,res)=>{
    res.send("Created successfully");
});

app.post("/user",async(req,res)=>{
    const data=req.body;
    const user=await User.create(data);
    res.json(user);
})    
app.put("/user",async(req,res)=>{
  res.send("PUT OPERATION SUCCESS")
})    
app.delete("/user",async(req,res)=>{
  res.send("DELETE OPERATION SUCCESS")
})

app.listen(5000,()=>{
    mongoose.connect("mongodb://localhost:27017/PALLAVI11")
    .then(console.log("MongoDB connected"))
    .catch(err=>console.log(err));

    console.log("Server Started at 5000");
});