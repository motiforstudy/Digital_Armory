import express from "express";
import authRouter from "./routes/authRoutes.js";
import armoryRouter from "./routes/armoryRoutes.js";

const app = express();
app.use(express.json());

app.use(authRouter, "/api");
app.use(armoryRouter, "/api");

app.listen(3000, ()=>{
    console.log("the server is ready: ");
});