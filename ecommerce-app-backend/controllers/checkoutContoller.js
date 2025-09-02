const checkoutModel = require('../models/productChekoutModel')

const productCheckout = async (req,res)=>{
    console.log("checkout::",req.body)
    try{
        const {userID,products,userName,address} = req.body
        const checkout = await checkoutModel.create({
            userID,
            products,
            userName,
            address
        })
        res.status(200).json({checkout,message:"Checkout Successfully"})
    }catch(error){
        console.error(error)
        res.status(500).json({message:"Internal Server Error"})
    }
}




module.exports = productCheckout