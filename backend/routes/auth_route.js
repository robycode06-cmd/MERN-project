import express from "express";
import createUser from "../controller/registerUser.js";
import loginUser from "../controller/login.js";


const auth_router = express.Router();

//for signup
auth_router.post('/signup',createUser);

//for signin
auth_router.post('/login',loginUser);

export default auth_router;