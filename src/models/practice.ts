import mongoose, { model, models } from "mongoose";

interface practIce {
    fullname:string
    email:string
    password:string,
    image:String
}
const practiceSchame = new mongoose.Schema<practIce>({
    fullname:{type:String, require:true},
    email:{type:String, require:true},
    password:{type:String, require:true},
    image:{type:String, require:true}
    // image1:{type:String, require:true}

})

export const practiceModel =models.practice || model('practice' , practiceSchame)
