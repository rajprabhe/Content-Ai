import express from "express"
import dotenv from "dotenv"
import { connecteDB } from "./lib/db.js"
dotenv.config()

const app = express()
const PORT = process.env.PORT

app.get("/health", (req, res) =>{
    res.json("Hello from ContentAI Server")
})

app.listen(PORT, ()=>{
    connecteDB()
    console.log(`Server Started on ${PORT}`)
})

//1:41:01

