import userModel from "../models/userModel.js";
import validator from "validator"
import bcrypt, { hash } from "bcrypt"
import jwt from "jsonwebtoken"


const userRegister = async(req,res)=>{

    try {

        const {name,email,password} = req.body

        const exists = await userModel.findOne({email})
        
        if (!name || !email || !password) {
           return res.json({success:false,message:"Missing Details"})
        }

        if (exists) {
           return res.json({success:false,message:"User already exists"})
        }

        if (!validator.isEmail(email)) {
          return res.json({success:false,message:"Enter valid email"})
        }

        if (password.length < 8) {
          return res.json({success:false,message:"Enter Strong Password"})
        }

        const salt = await bcrypt.genSalt(10)
        const hassedPassword = await bcrypt.hash(password,salt)

        const userData = new userModel({
            name,
            email,
            password:hassedPassword
        })

        const user = await userData.save()

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.json({success:true,token})


    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


const userLogin = async(req,res)=>{

    try {
        
        const {email,password} = req.body

        const user = await userModel.findOne({email})

        if (!user) {
          return  res.json({success:false,message:"User Does not exist"})
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if (isMatch) {
            const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
            res.json({success:true,token})
        }else{
            res.json({success:false,message:"InvalidCreadintial"})
        }

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

const adminLogin = async(req,res)=>{

    try {
        const {email,password} = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({email},process.env.JWT_SECRET)
            res.json({success:true,token})
        }else{
            res.json({success:false,message:"Invalid Creadintial"})
        }
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

export {userRegister,userLogin,adminLogin}