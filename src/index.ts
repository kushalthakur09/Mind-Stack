import express from "express";

const app=express();



app.post("/api/v1/signup",(req,res)=>{
    return res.json({message:"hello"});
})

app.post("/api/v1/signin",(req,res)=>{
    return res.json({message:"hello"});
})

app.post("/api/v1/content",(req,res)=>{
    return res.json({message:"hello"});
})

app.get("/api/v1/content",(req,res)=>{
    return res.json({message:"hello"});
})


app.listen(8080,()=>{
    console.log("App Started Listening on PORT : 8080");
})
