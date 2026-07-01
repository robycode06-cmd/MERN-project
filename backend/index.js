import express from "express";
import dotenv from "dotenv";
import connectDB from "./db_connect.js";



//config
dotenv.config();//ye krne sai hi dotenv idhr access ho paegi 

//connection with db
connectDB(process.env.URL);

//handler
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));



//listener
app.listen(process.env.PORT,()=>{console.log("Server is started at port",process.env.PORT)});