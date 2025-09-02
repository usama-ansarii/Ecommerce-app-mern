const express = require("express")
const app = express()
const userRouter = require("./routes/user.routes")
const productRouter = require("./routes/product.routes")
const checkoutRouter = require("./routes/checkout.routes")
const paymentRouter = require("./routes/payment.routes")
const cors = require("cors")
const dotenv = require("dotenv")
const path = require("path")
dotenv.config()
const connectToDB = require('./config/db')
connectToDB()

const cookieParse = require("cookie-parser")

app.use(cors(
    {
        origin: ["http://localhost:3000"],
        credentials: true,
    }
))
app.use(cookieParse())
app.use(express.static(path.join(__dirname, 'public/images/uploads')));
app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use("/user",userRouter)
app.use("/product",productRouter)
app.use("/order",checkoutRouter)
app.use("/checkout",paymentRouter)




app.listen(8000,()=>{
    console.log("Server is running on port on 8000")
})