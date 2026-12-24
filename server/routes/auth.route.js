import express from "express"
import { createuser, login, logout } from "../controllers/auth.controller.js"

const authRoutes = express.Router()

authRoutes.post("/signup", createuser)
authRoutes.post("/login", login)
authRoutes.get("/logout", logout)


export default authRoutes