const express = require("express");
const router = express.Router();
// const productModel = require("../models/product.model");
const multer = require("multer");
const crypto = require("crypto");
const path = require("path");
const UserAuth = require("../middleware/auth")
const createProduct = require('../controllers/productController')
const getProductsController = require("../controllers/getProductsContoller")
const authen = require("../middleware/adminAuth");
const { getCheckoutProduct, delAdminProduct } = require('../controllers/getCheckoutProductController');




const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, "../public/images/uploads");
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12, (err, bytes) => {
      if (err) {
        return cb(err);
      }
      const filename = bytes.toString("hex") + path.extname(file.originalname);
      cb(null, filename);
    });
  },
});


const upload = multer({ storage: storage });

router.post("/product",authen.adminAuth, upload.single("choosefile"), createProduct);

router.get("/deladminProducts/:id",authen.adminAuth,delAdminProduct)

router.get("/getAdminProducts",authen.adminAuth,getCheckoutProduct)


router.get("/getProducts",UserAuth.authUser,getProductsController.homePage)


module.exports = router;
