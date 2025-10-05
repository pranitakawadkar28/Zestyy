import express from "express"
import * as  userController from "../controllers/user.controllers.js"
import isAuth from "../middlewares/isAuth.js"


const userRouter=express.Router()

userRouter.get("/current", isAuth, userController.getCurrentUser)

export default userRouter