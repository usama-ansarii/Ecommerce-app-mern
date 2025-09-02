const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController")
const UserAuth = require("../middleware/auth")
const authen = require("../middleware/adminAuth");




router.post("/register", userController.registerUser);

router.post("/login",userController.loginUser);

router.post("/logout",UserAuth.authUser,userController.logoutUser);

router.post("/resetPassword",userController.resetPassword)

router.post("/newresetPassword",userController.NewResetPassword)



module.exports = router;
