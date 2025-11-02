const productModel = require('../models/productModel');
const Product = require('../models/productModel');

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error("❌ ERROR in getAllProducts:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Get product by ID
exports.getProductById = async (req, res) => {
    try {
        const product = await productModel.findById(req.params.id);
        res.json({
            success: true,
             product
        });
    } catch (error) {
        res. status(404).json({
            success: false,
            message: error.message
        });
    }
    
}


