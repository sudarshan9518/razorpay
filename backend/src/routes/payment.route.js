const express = require("express")
const paymentController = require("../controller/payment.controller")
const router = express.Router()




router.post('/create-order', paymentController.createOrder)

router.post('/verify', paymentController.verify)



module.exports = router