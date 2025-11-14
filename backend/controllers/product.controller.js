import mongoose from "mongoose";
import Product from "../models/product.model.js";


export const getProduct = async (req, res)=>{
    try{
        const products = await Product.find({});
        res.status(200).json({success:true, data: products});
    }catch(error){
        console.error("No Products",errror.message);
        res.status(500).json({success:false, message:"No products"});
    }
};

export const createProduct = async (req,res) =>{
    const product = req.body;
    if(!product.name || !product.price || !product.image){
        return res.status(400).json({ success:false, message: "Please provide all fields"});
    }
    const newproduct = new Product(product);
    try{
        await newproduct.save();
        res.status(201).json({success:true, message:"Successful"});
    }catch(error){
        console.error("Error in create product", error.message);
        res.status(500).json({success:false, message:"Server error"});
    }
};

export const updateProduct = async (req, res) =>{
    const {id}=req.params;
    const product = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success:false, message:"Not found"});
    }

    try {
        const update = await Product.findByIdAndUpdate(id, product,{new:true});
        res.status(200).json({success:true, message: "Updated"});
    } catch (error) {
        res.status(500).json({success:false, message: "Server error"});
    }
};

export const deleteProduct = async (req, res) => {
    const {id}=req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success:false, message:"Not found"});
    }

    try{
        await Product.findByIdAndDelete(id);
        res.status(200).json({success: true, message: "Deleted"});
    }catch(error){
        console.error("Product not found", error.message);
        res.status(500).json({success:false, message:"server error"});
    }
};