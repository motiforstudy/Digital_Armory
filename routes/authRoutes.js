import express from "express";

const authRouter = express();

authRouter.post("/auth/login", (req, res)=>{
    try{
        
    }catch(error){
        res.send("the problem is in post /auth/login")
    }
})

export default authRouter