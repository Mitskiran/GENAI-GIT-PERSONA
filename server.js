import express from "express"
import cors from "cors"
import {callPersona} from "./personaAI.js"
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(express.json());

app.get("/reply",async (req,res)=>{
    const reply = req.query.reply;
    console.log(reply)
    const response = await callPersona(reply);
    res.json(response.choices[0].message.content);
})
const port = process.env.PORT || 5000
app.listen(port,()=>{
    console.log(`Server is running on PORT ${port}`)
})

