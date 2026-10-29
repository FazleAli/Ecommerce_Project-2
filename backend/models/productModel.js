import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    new_price:{
        type:Number,
        required:true
    },
    old_price:{
        type:Number,
        required:true
    },
    sizes:{
        type:Array,
        required:true
    },
    image:{
        type:Array,
        required:true
    },
    bestseller:{
        type:Boolean,
        required:true
    },
    date:{
        type:Number,
        required:true
    }
})

const productModel = mongoose.model.product || mongoose.model("product",productSchema)

export default productModel