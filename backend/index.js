import dotenv from "dotenv"
dotenv.config()

import express from "express"
import connectDb from "./src/config/db.js"
import cookieParser from "cookie-parser"
import authRouter from "./src/routes/auth.route.js";
import cors from "cors"
import passport from "./src/config/passport.js";
import userRouter from './src/routes/user.routes.js'

const app=express()

const port=process.env.PORT || 5000

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)

app.listen(port, () => {
    connectDb()
    console.log(`Server is running on port ${port}`);
})