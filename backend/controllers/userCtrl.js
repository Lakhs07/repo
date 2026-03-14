const User = require('../models/usermodels');
const asyncHandler = require('express-async-handler');
const {generateToken} = require('../config/jwtToken');

//Create User
const createuser = asyncHandler(
    async (req ,res) => {
        const email =  req.body.email ;
        const findUser = await User.findOne({email});
        if(!findUser){
            const newUser = await User.create(req.body);
            return res.json(newUser);
        }
        else{
           throw new Error("User Already Exists");
        }
    }
);

//login User
 const loginUserCtrl = asyncHandler(
    async (req , res) =>{
        try{
            const {email , password} = req.body;
            const findUser = await User.findOne({email});
            if(findUser && findUser.isPasswordMatched(password)){
                res.json({
                    _id : findUser?.id,
                    firstName  : findUser?.firstName, 
                    lastName : findUser?.lastName,
                    email : findUser?.email , 
                    mobile : findUser?.mobile , 
                    token : generateToken(findUser?._id)
                });
                
            }

        }catch(error){
            throw new Error("Invalid Credentials");
        }
    }
 );

 //get all Users

 const getAllUser = asyncHandler(
    async (req , res ) =>{
    try{
        const getUser = await User.find();
        res.json(getUser);
    }
    catch(error){
        throw new Error(error)
    }
 }
 );

 //get User
 const getUser = asyncHandler(
    async (req,res) =>{
       const id = req.params;
       try{
        const getaUser = await User.findById(id);
        res.json({
            getaUser,
        });
       }
       catch(error){
        throw new Error(error);
       }
    }
 );

 //delete User
 const deleteUser = asyncHandler(
    async (req,res) =>{
       const {id} = req.params;
       try{
        const deleteaUser = await User.findByIdAndDelete(id);
        res.json({
            deleteaUser,
        });
       }
       catch(error){
        throw new Error(error);
       }
    }
 );

 //Update a user
const updatedUser = asyncHandler(
    async (req , res) =>{
        const {_id} = req.user;
        try{
            console.log(req.body);
            const updateaUser = await User.findByIdAndUpdate(_id , 
            {
                 FirstName  : req?.body?.firstName ,
                 LastName : req?.body?.lastName , 
                 email : req?.body?.email , 
                 mobile : req?.body?.mobile 
            } ,
            {
                new :true ,
                runValidators: true,
            });

            res.json({
                updateaUser
            });

        }
        catch(error){
            throw new Error(error) ;
        }
    }
);



module.exports = {createuser , loginUserCtrl , getAllUser , getUser , deleteUser , updatedUser} ; 