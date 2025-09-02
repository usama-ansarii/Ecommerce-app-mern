const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

module.exports.authUser = async (req, res, next) => {
  const token = req?.headers?.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Not authorized" });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decode.userId);


    
    if (user.role !== "user") {
      return res.status(403).json({ error: "Access denied" });
    }
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Not authorized" });
  }
};
