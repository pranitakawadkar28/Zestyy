import dotenv from "dotenv"
dotenv.config()

import express from "express"
import connectDb from "./src/config/db.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import authRouter from "./src/routes/auth.route.js";
import passport from "./src/config/passport.js";
import userRouter from './src/routes/user.routes.js'
import shopRouter from './src/routes/shop.routes.js'
import itemRouter from "./src/routes/item.routes.js"
import orderRouter from "./src/routes/order.routes.js"
import http from "http"
import { Server } from "socket.io"
import { socketHandler } from "./src/socket.js"

const app=express()
const server=http.createServer(app)

const io=new Server(server,{
   cors:{
    origin:"http://localhost:5173",
    credentials:true,
    methods:['POST','GET']
}
})

app.set("io", io)

const port=process.env.PORT

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());
app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use("/api/shop", shopRouter)
app.use("/api/item", itemRouter)
app.use("/api/order", orderRouter)


socketHandler(io)
server.listen(port, () => {
    connectDb()
    console.log(`Server is running on port ${port}`);
})