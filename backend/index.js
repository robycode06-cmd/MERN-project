import express from "express";
import dotenv from "dotenv";
import connectDB from "./db_connect.js";
import auth_router from "./routes/auth_route.js";


//config
dotenv.config();//ye krne sai hi dotenv idhr access ho paegi 

//connection with db
connectDB(process.env.URL);

//handler
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use('/',auth_router)



//listener
app.listen(process.env.PORT,()=>{console.log("Server is started at port",process.env.PORT)});