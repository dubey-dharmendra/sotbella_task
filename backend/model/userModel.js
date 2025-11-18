import mongoose from "mongoose";

const userSchema =  mongoose.Schema({
    name:String,
    contact:String,
    email:String,
    gender:String
})


export const User = mongoose.model('users', userSchema);
