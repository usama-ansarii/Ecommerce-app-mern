const productModel = require("../models/product.model");
const path = require("path");

const createProduct = async (req, res) => {
    try {
      console.log("Storage",path.join(__dirname,"../public/images/uploads"));
      
     console.log(req.file)
      const { productName, price, offerprice, category } = req.body;
      const product = await productModel.create({
        productName,
        price,
        offerprice,
        category,
        imagePath: `${req.file.filename}`,
        
      });
      res.json(product);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server Error" });
    }
  }

  module.exports = createProduct