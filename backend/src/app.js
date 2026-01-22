const express = require("express")
const productRoutes = require("../src/routes/product.route")
const cors = require("cors")
const paymentRoutes = require("../src/routes/payment.route")

const app =  express()

app.use(cors())

app.use(express.json())


app.use("/api/products", productRoutes)
app.use("/api/payments", paymentRoutes)




module.exports = app;






