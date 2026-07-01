import mongoose from "mongoose";

async function connectDB(url){
    console.log("Mongoose connected")
    return mongoose.connect(url);
}

export default connectDB;