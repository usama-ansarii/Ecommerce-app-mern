const userModel = require("../models/user.model");

const bcrypt = require("bcrypt");
// const { userToken } = require("../services/tokenService");
const jwt = require("jsonwebtoken");
const sendPasswordResetEmail = require("../services/nodemailer")

const registerUser = async (req, res) => {
  console.log(req.body);
  try {
    const {userName, email, password } = req.body;

    const existingUser = await userModel.findOne({ email, userName });

    if (existingUser) {
      return res.status(409).json({ error: "User already exists choose different" });
    }
    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      userName,
      email,
      password: hashpassword,
      
    });


    res.status(201).json({ message: "User created successfully", newUser });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ error: "Internal Server Error. Please try again later." });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ error: "Email or password is incorrect" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Email or password is incorrect" });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        userName: user.userName,
        role: user.role,
      },
      process.env.JWT_SECRET
    );

    res.cookie("auth-token", token, {
      httpOnly: true,
      domain: "localhost",
      secure: true,
      sameSite: "None",
      maxAge: 60 * 60 * 6000,
      expires: new Date(Date.now() + 60 * 60 * 6000),
    });

    return res.status(200).json({
      message: "User Login Successfully",
      user,
      token,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


const logoutUser = (req, res) => {
  try {
    res.clearCookie("auth-token", { domain: "localhost" });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    console.error(error);
  }
};


const resetPassword = async (req,res)=>{
  try {
    const {email} = req.body;
    const user = await userModel.findOne({
      email
    });

    if(!user){
      return res.status(404).json({ message: 'User not found' });
    }

    await sendPasswordResetEmail(user)

    res.status(200).json({message:"Password reset email sent"})
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
}

const NewResetPassword = async (req,res)=>{
  console.log(req.body)
  try {
    const {password,token} = req.body;

    const decode  = jwt.verify(token, process.env.JWT_SECRET)
    const userId = decode.id;


    const hashPassword = await bcrypt.hash(password,10)
    
    await userModel.findByIdAndUpdate(userId,{password:hashPassword})
    res.status(200).json({message:"Password updated successfully"})
  } catch (error) {
    console.error('Error updating password:', error.message);
    res.status(400).json({ message: 'Invalid or expired token' });
  }
}


module.exports = { registerUser, loginUser,logoutUser,resetPassword,NewResetPassword };
