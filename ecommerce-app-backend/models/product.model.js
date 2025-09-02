const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    minlength: [3, "Name must be at least 3 characters long"],
  },
  price: {
    type: Number,
    required: true,
  },
  offerprice: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["Womens", "Kids", "Mens"],
  },
  imagePath: [
    {
      type: String,
      required: true,
    },
  ],
});

const product = mongoose.model("product", productSchema);
module.exports = product;
