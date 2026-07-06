const express=require("express")
const app=express()

app.listen(8080)

app.post("/order",async (req,res)=>(
  res.send("success")
))