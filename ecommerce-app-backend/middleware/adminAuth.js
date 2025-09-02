const jwt = require("jsonwebtoken")


module.exports.adminAuth= async(req,res,next)=>{
    const token = req?.headers?.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({error:"Not authorized"})
    }
    try{

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    if(decode.role !== "admin"){
        return res.status(403).json({error:"Access denied"})
    }
    req.user = decode;
    next()
    }catch(err){
        return res.status(401).json({error:"Not authorized"})
    }
}

