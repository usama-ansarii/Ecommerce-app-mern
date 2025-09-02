const jwt = require("jsonwebtoken");
const userToken =  (user,res)=>{
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        userName: user.userName,
      },
      process.env.JWT_SECRET
    );

    res.cookie("authToken",token,{
      httpOnly: true,
      maxAge: 60*60*6000
    })
    return token;
}


module.exports = {userToken}