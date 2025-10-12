import express from "express"
import isAuth from "../middleware/isAuth.js"
import * as orderController from "../controllers/order.controllers.js"

const router=express.Router()

router.post("/place-order",isAuth, orderController.placeOrder)
router.post("/verify-payment",isAuth, orderController.verifyPayment)
router.get("/my-orders",isAuth, orderController.getMyOrders)
router.get("/get-assignments",isAuth, orderController.getDeliveryBoyAssignment)
router.get("/get-current-order",isAuth, orderController.getCurrentOrder)
router.post("/send-delivery-otp",isAuth, orderController.sendDeliveryOtp)
router.post("/verify-delivery-otp",isAuth, orderController.verifyDeliveryOtp)
router.post("/update-status/:orderId/:shopId",isAuth, orderController.updateOrderStatus)
router.get('/accept-order/:assignmentId',isAuth, orderController.acceptOrder)
router.get('/get-order-by-id/:orderId',isAuth, orderController.getOrderById)
router.get('/get-today-deliveries',isAuth, orderController.getTodayDeliveries)

export default router