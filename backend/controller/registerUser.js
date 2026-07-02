import express from "express";
import USER from '../model/User.js';
import bcrypt from "bcrypt";

async function createUser(req,res){
    const {name,email,password,role}= req.body;
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password,salt);
    await USER.create({
        name,
        email,
        password:hashPassword,
        role,
    })
    return res.json({message:"User created Successfullly"});
}

export default createUser;