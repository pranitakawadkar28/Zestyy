import express from "express"
import isAuth from "../middleware/isAuth.js"
import { upload } from "../middleware/multer.js"
import * as itemController from "../controllers/item.controller.js"

const router=express.Router()

router.post("/add-item", isAuth, upload.single("image"), itemController.addItem)
router.post("/edit-item/:itemId", isAuth, upload.single("image"), itemController.editItem)
router.get("/get-by-id/:itemId", isAuth, itemController.getItemById)
router.get("/delete/:itemId", isAuth, itemController.deleteItem)
router.get("/get-by-city/:city", isAuth, itemController.getItemByCity)
router.get("/get-by-shop/:shopId", isAuth, itemController.getItemsByShop)
router.get("/search-items", isAuth, itemController.searchItems)
router.post("/rating", isAuth, itemController.rating)

export default router