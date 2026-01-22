const productModel = require("../models/product.model")


async function createProduct(req, res){

    const{image, title,description,price:{amount,currency} } = req.body;

    try{
        const product = await productModel.create({
            image, title,description,price:{amount,currency}

        })
        return res.status(201).json({
            message :"product created successfully",
            product

        })

    }
    catch(error){
return res.status(400).json({
    message :"somthing went wrong",
    error :error.message
})        
    }


}


async function getProduct(req, res){

    try{
        const product = await productModel.findOne()

        return res.status(200).json({
            message:"product featchd succesfully",
            product
        })

    }
    catch(error){
        return res.status(500).json({
            message :"something went wrong",
            error :error.message
        })
    }
}



module.exports = {createProduct,getProduct}