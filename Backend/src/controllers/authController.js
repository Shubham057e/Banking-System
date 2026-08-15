const userModel = require("../models/usermodel.js");
const jwt = require("jsonwebtoken");
const Emailservice = require("../services/emailservice.js")


// user register controller
// POST/api/auth/register
async function userRegisterController( req , res ){
   const { email , password , name } = req.body;

   const isExisted = await userModel.findOne({email});
   if(isExisted){
    return res.status(400).json({message :"User already exist", status : "failed"});
   }

   const user = await userModel.create({
    email , password , name
   })
   const token = jwt.sign({userId:user._id} , process.env.JWT_SECRET, {expiresIn :"3d"})
   res.cookie("token", token)
   res.status(201).json({
    user:{
        _id:user._id,
        email:user.email,
        name:user.name
    },
    token
   })

   await Emailservice.sendRegistrationEmail(user.email , user.name);
}

// user login controller
// POST/api/auth/login
async function userLoginController( req , res){
    const { email , password} = req.body;
    const existed = await userModel.findOne({email}).select("+password");
    if(!existed){
        return res.status(401).json({message : " Email or Password Invalid"});
    }
   const isValidpassword = await existed.comparePassword(password)
   if(!isValidpassword){
       return res.status(401).json({message : " Email or Password Invalid"});
   }

   const token = jwt.sign({userId:existed._id} , process.env.JWT_SECRET, {expiresIn :"1hr"})
   res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false
});
   res.status(200).json({token , existed});
   await Emailservice.sendLoginEmail(existed.email , existed.name);
}

/**
 * - User Logout Controller
 * - POST /api/auth/logout
  */
async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }



    await tokenBlackListModel.create({
        token: token
    })

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })

}

module.exports = { userRegisterController , userLoginController , userLogoutController}