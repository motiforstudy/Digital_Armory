import express from "express";

const armoryRouter = express();

armoryRouter.get("/armory/available", (req, res)=>{
    try{
        
    }catch(error){
        res.send("the problem is in get /armory/available")
    }
})

armoryRouter.patch("/armory/checkout", (req, res)=>{
    try{
        
    }catch(error){
        res.send("the problem is in patch /armory/checkout")
    }
})

export default armoryRouter