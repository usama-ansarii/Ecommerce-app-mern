const productChekoutModel = require("../models/productChekoutModel")




module.exports.getCheckoutProduct = async (req, res) => {
    try {
      const productcheckouts = await productChekoutModel.find();
      res.status(200).json({
        data: productcheckouts,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({
        message: "Failed to fetch products",
      });
    }
  };

  module.exports.delAdminProduct = async(req,res) =>{
  try{
    const deleteProduct = await productChekoutModel.findByIdAndDelete(req.params.id)
    if(!deleteProduct){
      return res.status(404).json({error:"Product not found"})
    }
   res.status(200).json({message: "Product deleted"})
  }catch(error){
    res.status(500).json({
      message: "Failed to delete product",
    });
  }
}


 
