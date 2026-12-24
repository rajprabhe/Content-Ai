import express from "express"
import dotenv from "dotenv"
import { connecteDB } from "./lib/db.js"
import authRoutes from "./routes/auth.route.js"
import cookieParser from "cookie-parser"
import cors from "cors"
dotenv.config()

const app = express()
const PORT = process.env.PORT

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}))



app.get("/health", (req, res) =>{
    res.json("Hello from ContentAI Server")
})


app.use("/api/auth", authRoutes)

app.listen(PORT, ()=>{
    connecteDB()
    console.log(`Server Started on ${PORT}`)
})



