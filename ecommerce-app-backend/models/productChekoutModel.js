const mongoose = require("mongoose");

const productCheckoutSchema = new mongoose.Schema({
  userID: {
    type: mongoose.Types.ObjectId,
    ref: "users",
    required: true,
  },
  products: [
    {
      productID: {
      type: mongoose.Types.ObjectId,
      ref: "product", // <<== this must match your model name
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    }
  ],
  userName: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

const checkoutModel = mongoose.model("productChekouts", productCheckoutSchema);
module.exports = checkoutModel;
