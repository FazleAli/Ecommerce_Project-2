import { v2 as cloudinary } from "cloudinary" 
import productModel from "../models/productModel.js"


const addProduct = async(req,res)=>{
    try {

        const {name,category,new_price,old_price,sizes,bestseller} = req.body

        const image1 = req.files.image1 && req.files.image1[0]
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]
        
        const images = [image1,image2,image3,image4].filter((item)=> item !== undefined)

        let imageUrl = await Promise.all(
            images.map(async(item)=>{
                let result = await cloudinary.uploader.upload(item.path,{resource_type:"image"})
                return result.secure_url
            })
        )

        const product = await productModel.create({
            name, 
            category,
            new_price:Number(new_price),
            old_price:Number(old_price),
            sizes:JSON.parse(sizes),
            bestseller: bestseller === "true",
            image: imageUrl,
            date:Date.now()
        })

        res.json({success:true,message:"Product Added",product})

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


const listProducts = async(req,res)=>{

    try {
        const products = await productModel.find({})
        res.json({success:true,products})

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


const removeProduct = async(req,res)=>{
    try {
        const {id} = req.body
        await productModel.findByIdAndDelete(id)
        res.json({success:true,message:"Product Deleted"})

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


const singleProduct = async(req,res)=>{
    try {
        
        const { id } = req.params

        const product = await productModel.findById(id)
        res.json({success:true,product})

    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}


export {addProduct,listProducts,removeProduct,singleProduct}