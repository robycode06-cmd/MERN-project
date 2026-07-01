import USER from "../model/User";
import { bcrypt } from 'bcrypt';

async function loginUser(req,res){
    const {email,password} = req.body;
    const user = await USER.findOne({email});
    const isMatch = bcrypt.compare(user.password,password);
    if(isMatch){
        return res.json({message:"Successfully login"});
    }
}