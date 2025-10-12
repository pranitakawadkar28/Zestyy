import express from "express"
import * as shopController from "../controllers/shop.controller.js"
import isAuth from "../middleware/isAuth.js"
import { upload } from "../middleware/multer.js"

const router=express.Router()

router.post("/create-edit",isAuth, upload.single("image"), shopController.createEditShop)
router.get("/get-my", isAuth, shopController.getMyShop)
router.get("/get-by-city/:city",isAuth, shopController.getShopByCity)

export default router