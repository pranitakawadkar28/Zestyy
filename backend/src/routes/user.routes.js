import express from "express"
import * as  userController from "../controllers/user.controllers.js"
import isAuth from "../middleware/isAuth.js";

const router=express.Router()

router.get("/current", isAuth, userController.getCurrentUser)
router.post('/update-location',isAuth, userController.updateUserLocation)

export default router