import express from "express"

const app=express();


app.post("api/v1/signup",(req,res)=>{
    console.log("hello");
})

app.post("api/v1/signin",(req,res)=>{
    console.log("hello");
})

app.post("api/v1/content",(req,res)=>{
    console.log("hello");
})

app.get("api/v1/content",(req,res)=>{
    console.log("hello");
})

app.listen(8080,()=>{
    console.log("APP STARTED LISTENING ON PORT 8080"); 
})