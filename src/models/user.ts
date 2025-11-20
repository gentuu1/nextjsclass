import { model, models, Schema } from "mongoose";

interface IUser{
    email:string
    password:string
    firstname:string
    lastname:string
}


const userSchema = new Schema<IUser>({
    email :{type:String, require:true},
    password:{type:String, required:true, select:false},
    firstname:String,
    lastname:String
})

export const userModel = models.User<IUser> || model("User", userSchema)