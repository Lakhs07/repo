const User = require("../models/usermodels");
const asyncHandler = require("express-async-handler");
const jwt = require('jsonwebtoken') ; 

const authMiddleware = asyncHandler(
    async (req , res , next) =>{
        let token ;
        if(req.headers.authorization.startsWith('Bearer')){
            token = req.headers.authorization.split(" ")[1] ;
            try{
                if(token){
                    const decoded = jwt.verify(token , process.env.JWT_TOKEN);
                    const user = await User.findById(decoded.id) ; 
                    req.user = user ;
                    next();
                }
            }catch(error){
                throw new Error("No Authorization Token Expired , Please Login Again!!");
            }
        }else{
            throw new Error("There is no Token Attached to the Header");
        }
    }
);

const isAdmin = asyncHandler(
    async (req , res , next) =>{
        const { email } = req.user ;
        const adminUser = await User.findOne({email});
        if(adminUser.role !== 'admin' ){
            throw new Error("You are not a Admin") ;
        } else{
            next();
        }
    }
);


module.exports = {authMiddleware , isAdmin} ;