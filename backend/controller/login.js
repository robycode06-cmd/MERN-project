import USER from "../model/User.js";
import  bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";

async function loginUser(req,res){
    const {email,password} = req.body;
    const user = await USER.findOne({email});
    if(!user){
        return res.json({message:"User not found"})
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.json({message:"password is incorrect"});
    }
    const token = jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"7d"});

    return res.json({message:"Logged in successfully",token,
        user:{
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
    }})
} 
export default loginUser