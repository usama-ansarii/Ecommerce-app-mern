const productModel = require("../models/product.model");

module.exports.homePage = async (req, res) => {
    try {
      const products = await productModel.find();
      res.status(200).json({
        data: products,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({
        message: "Failed to fetch products",
      });
    }
  };

 