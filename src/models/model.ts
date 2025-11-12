import mongoose, { models } from "mongoose";

interface IProduct {
    title:String,
    price:number
}

const productSchema = new mongoose.Schema<IProduct>({
    title : {type:String, require:true},
    price:{type:Number, require:true}
})

const productModel = models.product<IProduct> || mongoose.model('product', productSchema)

export default productModel