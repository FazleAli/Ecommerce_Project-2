import express from "express"
import userAuth from "../middleware/userAuth.js"
import { allOrders, placeOrder, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrders, verifyRazorpay, verifyStripe } from "../controllers/orderController.js"
import adminAuth from "../middleware/adminAuth.js"

const orderRouter = express.Router()

orderRouter.post("/place",userAuth,placeOrder)
orderRouter.post("/userOrders",userAuth,userOrders)
orderRouter.post("/list",adminAuth,allOrders)
orderRouter.post("/status",adminAuth,updateStatus)
orderRouter.post("/stripe",userAuth,placeOrderStripe)
orderRouter.post("/verifyStripe",userAuth,verifyStripe)
orderRouter.post("/razorpay",userAuth,placeOrderRazorpay)
orderRouter.post("/verifyRazorpay",userAuth,verifyRazorpay)

export default orderRouter