import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs" ;
import jwt from "jsonwebtoken" ;
const registerUser = async (req, res) => {
    const {name, email, password} = req.body ;
    try { const alreadyExists = await userModel.findOne({email}) ;
        if(alreadyExists){
            return res.status(400).json({message : "User already exists"}) ;
        }
        const newUser = new userModel({name, email, password}) ;
        console.log(newUser)
        await newUser.save() ;
        res.status(201).json({message : "User registered successfully"}) ;
    }
    catch(error){
        res.status(500).json({message : "Server error"}) ;
    }
}
const loginUser = async(req,res) => {
    const {email,password} = req.body ;
    try{
    const user = await userModel.findOne({email}) ;
    if (!user) {
        res.status(404).json({message : "No User Found"})
        return res.redirect("/register")
    }
    else{
        if(user.password === password){
            res.status(200).json({message : "User logged in successfully"})
            jwt.sign({id : user._id}, process.env.TOKEN_SECRET,{expiresIn : "1h"}, (err, token) => {
                if(err){
                    res.status(500).json({message : "Error generating token"})
                }
                else{
                    res.json({token})
                }   
            })
        }
        else{
            res.status(401).json({message : "Invalid credentials"})
        }
    }
    }
    catch(error){
        res.status(500).json({message : "Server error"}) ;
}
}

export default {register : registerUser, login : loginUser}